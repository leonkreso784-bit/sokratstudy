import * as DocumentPicker from 'expo-document-picker';
import { File } from 'expo-file-system';
import { countHr } from '@sokrat/core';
import { deckVersion, hash53, importDeck, type Deck } from '@sokrat/study';

import { defaultCourseName, importErrorMessage, isReadable, MAX_IMPORT_BYTES, privateCourseId, privateCourseMeta, UNREADABLE_MESSAGE } from './import-meta';
import { upsertDeck } from './study';

export type PreparedImport = { courseId: string; deck: Deck; version: string; defaultName: string };
export type PickResult = { ok: true; prepared: PreparedImport } | { ok: false; canceled: true } | { ok: false; canceled?: false; message: string };

/** Deletes the picker's cache copy. Never throws: a failed delete must not fail the import. */
function removeCopy(file: File) {
  try {
    if (file.exists) file.delete();
  } catch {
    // nothing more to do
  }
}

const bad = (message: string): PickResult => ({ ok: false, message });

/**
 * Opens the system picker, reads the file and validates it completely. Nothing is written here: a malformed file
 * gives a Croatian message and the course list stays as it was. `saveImport` writes (one transaction).
 */
export async function pickDeckFile(): Promise<PickResult> {
  let picked: DocumentPicker.DocumentPickerResult;
  try {
    picked = await DocumentPicker.getDocumentAsync({
      type: ['application/json', 'text/javascript', 'application/javascript', 'application/x-javascript', 'text/plain', 'application/octet-stream'],
      copyToCacheDirectory: true,
      multiple: false,
    });
  } catch {
    return bad(UNREADABLE_MESSAGE);
  }
  if (picked.canceled) return { ok: false, canceled: true };
  const asset = picked.assets[0];
  if (!asset) return { ok: false, canceled: true };
  const file = new File(asset.uri);
  if ((asset.size ?? 0) > MAX_IMPORT_BYTES) {
    removeCopy(file);
    return bad(UNREADABLE_MESSAGE);
  }
  let text: string;
  try {
    if ((file.size ?? 0) > MAX_IMPORT_BYTES) return bad(UNREADABLE_MESSAGE);
    text = await file.text();
  } catch {
    return bad(UNREADABLE_MESSAGE);
  } finally {
    // The picker copied the file into the cache dir; it must not stay there (success or failure).
    removeCopy(file);
  }
  if (!isReadable(text, asset.size ?? text.length)) return bad(UNREADABLE_MESSAGE);

  const version = deckVersion(text);
  const courseId = privateCourseId(text, hash53);
  let res: ReturnType<typeof importDeck>;
  try {
    res = importDeck(text, { courseId });
  } catch {
    return bad(UNREADABLE_MESSAGE);
  }
  if (!res.ok || !res.deck) return bad(importErrorMessage(res.errors, countHr));
  return { ok: true, prepared: { courseId, deck: res.deck, version, defaultName: defaultCourseName(res.deck.title, asset.name) } };
}

/** Writes the prepared deck as a private file course. Importing the same text again updates the same course. */
export function saveImport(p: PreparedImport, name: string): { courseId: string; count: number } {
  upsertDeck(p.deck, privateCourseMeta(p.courseId, name, p.version));
  return { courseId: p.courseId, count: p.deck.cards.length };
}
