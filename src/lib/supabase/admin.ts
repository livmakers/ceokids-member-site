import 'server-only';
import { createClient } from '@supabase/supabase-js';

/** 本部操作専用（サーバー内だけで使用。呼び出し前に必ず requireAdmin() で本部確認） */
export function createAdminClient() {
  return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
