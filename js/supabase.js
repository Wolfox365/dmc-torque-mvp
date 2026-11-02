
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

// Replace these placeholders with your actual Supabase credentials.
const SUPABASE_URL = "https://wnlfxpfksvliwzaiqzpa.supabase.co/rest/v1/";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_fq_2gPcmHTUovcUCm9QZDQ_SM0MN6hE";

export const supabase = createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);
