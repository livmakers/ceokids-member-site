import 'server-only';
import { redirect } from 'next/navigation';
import { cache } from 'react';
import { createClient } from './supabase/server';

export type Profile = {
  id: string; email: string | null; display_name: string | null; role: 'admin' | 'member';
  classroom_id: string | null; phone: string | null; line_id: string | null; line_user_id: string | null;
  line_link_code: string | null; notify_channel: 'email' | 'line' | 'both';
};

export const getSession = cache(async () => {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;
  const { data: profile } = await supabase.from('profiles').select('*').eq('id', user.id).single();
  let classroom = null;
  if (profile?.classroom_id) {
    const { data } = await supabase.from('classrooms').select('*').eq('id', profile.classroom_id).single();
    classroom = data;
  }
  return { user, profile: profile as Profile | null, classroom, supabase };
});

export async function requireUser() {
  const s = await getSession();
  if (!s || !s.profile) redirect('/login');
  return s;
}

export async function requireAdmin() {
  const s = await requireUser();
  if (s.profile.role !== 'admin') redirect('/');
  return s;
}
