// ========================================
// Supabase Configuration
// ========================================

import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

const SUPABASE_URL = 'https://tnhezqytepxexgydohxs.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_KKJBVQS1HF49uWA3_etg-g_ITwbMNjB';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);