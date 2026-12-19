import { useEffect, useRef, useState } from 'react';
import { KeyboardAvoidingView, Modal, Platform, Pressable, Text, View } from 'react-native';

import { useTheme } from '@/theme/use-theme';

import { PrimaryButton } from '../primary-button';
import { AnswerField } from './answer-field';

/**
 * "Prijavi grešku": a sheet with a multiline field and "Pošalji". iOS presents the native page sheet; Android a
 * bottom-anchored panel. Saving is local only (addReport), then a thank-you and close.
 */
export function ReportSheet({ visible, onClose, onSend }: { visible: boolean; onClose: () => void; onSend: (note: string) => void }) {
  const { c, type } = useTheme();
  const [note, setNote] = useState('');
  const [sent, setSent] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  // A pending auto-close must not outlive the sheet: reopening within 1.4 s would otherwise close the new sheet.
  useEffect(() => () => clearTimeout(timer.current), []);
  const close = () => {
    clearTimeout(timer.current);
    setNote('');
    setSent(false);
    onClose();
  };
  const send = () => {
    onSend(note.trim());
    setSent(true);
    timer.current = setTimeout(close, 1400);
  };
  return (
    <Modal visible={visible} animationType="slide" transparent={Platform.OS !== 'ios'} presentationStyle={Platform.OS === 'ios' ? 'pageSheet' : undefined} onRequestClose={close}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1, justifyContent: 'flex-end', backgroundColor: Platform.OS === 'ios' ? c.background : '#00000066' }}>
        {Platform.OS !== 'ios' ? <Pressable accessibilityLabel="Zatvori" style={{ flex: 1 }} onPress={close} /> : null}
        <View testID="report-sheet" style={{ backgroundColor: c.surface, padding: 20, gap: 16, borderTopLeftRadius: 20, borderTopRightRadius: 20, paddingBottom: 28 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <Text accessibilityRole="header" style={{ fontSize: type.title2.size, fontWeight: type.title2.weight, color: c.ink }}>Prijavi grešku</Text>
            <Pressable accessibilityRole="button" accessibilityLabel="Odustani" onPress={close} style={{ minHeight: 44, minWidth: 44, alignItems: 'flex-end', justifyContent: 'center' }}>
              <Text style={{ fontSize: type.body.size, color: c.primary }}>Odustani</Text>
            </Pressable>
          </View>
          {sent ? (
            <Text testID="report-thanks" style={{ fontSize: type.body.size, color: c.ink, paddingVertical: 24 }}>Hvala. Spremljeno na ovom uređaju.</Text>
          ) : (
            <>
              <AnswerField value={note} onChange={setNote} locked={false} state="empty" caption="Što nije u redu s ovom karticom?" placeholder="Opiši grešku" testID="report-note" autoFocus multiline />
              <PrimaryButton testID="report-send" label="Pošalji" onPress={send} disabled={note.trim() === ''} />
            </>
          )}
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}
