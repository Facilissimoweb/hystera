import { createClient } from "@supabase/supabase-js";

const supabaseUrl =
  import.meta.env.VITE_SUPABASE_URL ||
  "https://gdbgyzkfazzwmiexytxx.supabase.co";
const supabasePublishableKey =
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  "sb_publishable_t-uLPyJ3U_A1G8T81R6vNg__WjmteB-";

export const supabase = createClient(supabaseUrl, supabasePublishableKey);
