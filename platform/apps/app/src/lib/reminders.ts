import * as Notifications from 'expo-notifications';
import { AndroidImportance } from 'expo-notifications';
import { useEffect, useState } from 'react';
import { AppState, Platform } from 'react-native';

import { planReminders } from '@sokrat/core';

import { cachedDeadlines, merlinRealShown } from './merlin-cache';
import { getPref, setPref } from './prefs';
import { remainingTodayAll, upcomingExams } from './study';
import { getXica } from './xica-store';

const CHANNEL = 'podsjetnici';

// Show reminders that arrive while the app is open (a banner, no sound, no badge).
Notifications.setNotificationHandler({
  handleNotification: async () => ({ shouldShowBanner: true, shouldShowList: true, shouldPlaySound: false, shouldSetBadge: false }),
});

async function ensureChannel() {
  if (Platform.OS !== 'android') return;
  await Notifications.setNotificationChannelAsync(CHANNEL, { name: 'Podsjetnici', importance: AndroidImportance.DEFAULT });
}

export type ReminderPermission = 'granted' | 'denied' | 'undetermined';

export async function reminderPermission(): Promise<ReminderPermission> {
  const p = await Notifications.getPermissionsAsync();
  if (p.granted) return 'granted';
  // Android 13+ reports "denied" before the app has ever asked; canAskAgain tells the two apart.
  return p.status === Notifications.PermissionStatus.UNDETERMINED || p.canAskAgain ? 'undetermined' : 'denied';
}

/** Shows the system prompt. Only call it from a user action (a reminder switch, the first exam date), never at launch. */
export async function requestReminderPermission(): Promise<ReminderPermission> {
  await ensureChannel(); // Android 13+ shows no prompt until a channel exists
  if ((await reminderPermission()) === 'undetermined') await Notifications.requestPermissionsAsync();
  return reminderPermission();
}

let chain: Promise<void> = Promise.resolve();

/**
 * Cancels everything Sokrat scheduled and schedules the current plan. Stable ids plus cancel-all make it idempotent.
 * Does nothing without permission. Calls are serialised so two syncs never interleave.
 */
export function syncReminders(): Promise<void> {
  chain = chain.then(run, run);
  return chain;
}

async function run(): Promise<void> {
  try {
    if ((await reminderPermission()) !== 'granted') return;
    await ensureChannel();
    const now = new Date();
    const plan = planReminders({
      now,
      exams: upcomingExams(now),
      deadlines: merlinRealShown() ? (cachedDeadlines() ?? []) : [],
      remainingToday: remainingTodayAll(now),
      studyTime: getPref('reminders.studyTime'),
      hasMealRight: getXica()?.summary.hasMealRight ?? false,
      prefs: { study: getPref('reminders.study') === '1', exam: getPref('reminders.exam') === '1', subsidy: getPref('reminders.subsidy') === '1', deadline: getPref('reminders.deadline') === '1' },
    });
    await Notifications.cancelAllScheduledNotificationsAsync();
    for (const r of plan) {
      await Notifications.scheduleNotificationAsync({
        identifier: r.id,
        content: { title: r.title, body: r.body },
        trigger: { type: Notifications.SchedulableTriggerInputTypes.DATE, date: r.at, channelId: CHANNEL },
      });
    }
  } catch (e) {
    if (__DEV__) console.warn('[reminders] sync failed', e);
  }
}

/** After the user sets an exam date: the first one ever asks for permission (once), then everything is rescheduled. */
export async function onExamSet(): Promise<void> {
  if (getPref('reminders.exam') === '1' && getPref('reminders.asked') !== '1') {
    setPref('reminders.asked', '1');
    await requestReminderPermission();
  }
  await syncReminders();
}

/** Re-syncs when the app returns to the foreground. */
export function useForegroundSync() {
  useEffect(() => {
    const sub = AppState.addEventListener('change', (s) => {
      if (s === 'active') void syncReminders();
    });
    return () => sub.remove();
  }, []);
}

/** Permission state for the Podsjetnici screen; refreshes when the app returns from the phone settings. */
export function useReminderPermission(): [ReminderPermission | null, () => Promise<void>] {
  const [p, setP] = useState<ReminderPermission | null>(null);
  const refresh = () => reminderPermission().then(setP);
  useEffect(() => {
    let live = true;
    const read = () => void reminderPermission().then((v) => live && setP(v));
    read();
    const sub = AppState.addEventListener('change', (s) => {
      if (s === 'active') read();
    });
    return () => {
      live = false;
      sub.remove();
    };
  }, []);
  return [p, refresh];
}

/** Dev only (Mjerenje): scheduled count and the next trigger time. */
export async function scheduledSummary(): Promise<string> {
  const all = await Notifications.getAllScheduledNotificationsAsync();
  const times = await Promise.all(all.map((n) => Notifications.getNextTriggerDateAsync(n.trigger as Notifications.SchedulableNotificationTriggerInput)));
  const ms = times.filter((t): t is number => typeof t === 'number');
  return `Podsjetnici: ${all.length} zakazano, sljedeći ${ms.length ? new Date(Math.min(...ms)).toLocaleString('hr-HR', { timeZone: 'Europe/Zagreb' }) : 'nijedan'}`;
}
