// ========================================
// Supabase Configuration
// ========================================

import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

const SUPABASE_URL = 'https://tnhezqytepxexgydohxs.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRuaGV6cXl0ZXB4ZXhneWRvaHhzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzE3OTcyNTIsImV4cCI6MjA4NzM3MzI1Mn0.mK_7H3Dc028CVa68dtgiW7RIFWdc0hCMjpUmgxNG8aI';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);