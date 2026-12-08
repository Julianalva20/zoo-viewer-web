/*
 * Author: Yassine Ouzzi (000987422)
 * Date: December 8, 2026
 * Description:
 * This file creates the connections to Supabase.
 * Inputs: the project URL and publishable key from .env.local.
 * Processing: supabase is the normal client, used for logins and public reads.
 * supabaseAs makes a client that sends the user's token with every request.
 * Output: both clients, so RLS policies always know who is asking.
 */

import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!;

// Normal client: logins in the browser and public reads
export const supabase = createClient(url, key);

// Client for API routes: asks the database as the logged-in user
export const supabaseAs = (authHeader: string) =>
  createClient(url, key, {
    global: { headers: { Authorization: authHeader } },
    auth: { persistSession: false, autoRefreshToken: false },
  });
