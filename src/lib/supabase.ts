import { createClient, SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(supabaseUrl!, supabaseAnonKey!)
  : null;

export async function syncSnapshotToCloud(payload: Record<string, unknown>): Promise<{ ok: boolean; message: string }> {
  if (!supabase) {
    return {
      ok: false,
      message: 'Supabase env vars not set yet — all data is safely saved on this device.',
    };
  }
  const { data: userData } = await supabase.auth.getUser();
  if (!userData.user) {
    return { ok: false, message: 'Sign in with Supabase Auth to sync across devices.' };
  }
  const { error } = await supabase.from('tanu_medical_state').upsert({
    user_id: userData.user.id,
    checklist_done: payload,
    updated_at: new Date().toISOString(),
  });
  if (error) return { ok: false, message: error.message };
  return { ok: true, message: 'Synced to Supabase cloud!' };
}
