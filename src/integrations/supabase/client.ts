import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://ymjtfkwmjdfprzajsplz.supabase.co";
const SUPABASE_KEY = "sb_publishable_SL4Pogy6l_bHxW4Aiu0FVg__YeJwVh1";

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);
