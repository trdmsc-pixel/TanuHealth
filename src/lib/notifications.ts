import { Capacitor } from '@capacitor/core';
import { LocalNotifications } from '@capacitor/local-notifications';
import { Haptics, ImpactStyle } from '@capacitor/haptics';
import type { RoutineItem } from '../data/planData';

// Gentle crystalline chime via Web Audio API (no external audio assets needed)
export function playJellyChime(completed = true): void {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    const now = ctx.currentTime;
    if (completed) {
      osc.frequency.setValueAtTime(523.25, now); // C5
      osc.frequency.exponentialRampToValueAtTime(783.99, now + 0.09); // G5
      osc.frequency.exponentialRampToValueAtTime(1046.5, now + 0.19); // C6
    } else {
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.exponentialRampToValueAtTime(329.63, now + 0.12);
    }
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.11, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.3);
  } catch {
    // Ignore audio context autoplay blocks
  }
}

export async function triggerJellyHaptic(): Promise<void> {
  try {
    if (Capacitor.isNativePlatform()) {
      await Haptics.impact({ style: ImpactStyle.Medium });
    } else if ('vibrate' in navigator) {
      navigator.vibrate(14);
    }
  } catch {
    // Ignore unsupported vibration
  }
}

export async function requestNotificationAccess(): Promise<'granted' | 'denied' | 'unsupported'> {
  try {
    if (Capacitor.isNativePlatform()) {
      const perm = await LocalNotifications.requestPermissions();
      return perm.display === 'granted' ? 'granted' : 'denied';
    }
    if (!('Notification' in window)) return 'unsupported';
    const res = await Notification.requestPermission();
    return res === 'granted' ? 'granted' : 'denied';
  } catch {
    return 'unsupported';
  }
}

export async function scheduleAllRoutineReminders(items: RoutineItem[]): Promise<{ scheduled: number; mode: 'native' | 'web' }> {
  const enabled = items.filter((i) => i.reminderEnabled && /^\d{2}:\d{2}$/.test(i.notifyTime));
  if (Capacitor.isNativePlatform()) {
    try {
      const pending = await LocalNotifications.getPending();
      if (pending.notifications.length > 0) {
        await LocalNotifications.cancel({ notifications: pending.notifications });
      }
      const notifications = enabled.map((item, idx) => {
        const [hour, minute] = item.notifyTime.split(':').map(Number);
        return {
          id: 1000 + idx,
          title: `${item.emoji} ${item.timeLabel} — TanuHealth`,
          body: item.title,
          schedule: {
            on: { hour, minute },
            repeats: true,
            allowWhileIdle: true,
          },
          smallIcon: 'ic_stat_icon_config_sample',
          iconColor: '#DF7433',
        };
      });
      if (notifications.length > 0) {
        await LocalNotifications.schedule({ notifications });
      }
      return { scheduled: notifications.length, mode: 'native' };
    } catch {
      return { scheduled: 0, mode: 'native' };
    }
  }
  return { scheduled: enabled.length, mode: 'web' };
}

export async function sendTestNotification(): Promise<boolean> {
  try {
    if (Capacitor.isNativePlatform()) {
      await LocalNotifications.schedule({
        notifications: [
          {
            id: 9999,
            title: '✨ TanuHealth Reminder Ready',
            body: 'Your daily routine reminders are glowing and active!',
            schedule: { at: new Date(Date.now() + 1500) },
          },
        ],
      });
      return true;
    }
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification('✨ TanuHealth Reminder Ready', {
        body: 'Your daily routine reminders are glowing and active!',
      });
      return true;
    }
  } catch {
    // Fallback handled by UI toast
  }
  return false;
}
