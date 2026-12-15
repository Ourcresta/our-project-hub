import {createClient} from '@supabase/supabase-js';
const env=(import.meta as unknown as {env:Record<string,string|undefined>}).env;
const url=env.VITE_SUPABASE_URL||'https://plhzujpwsvuqivxbukmt.supabase.co';
const key=env.VITE_SUPABASE_PUBLISHABLE_KEY||env.VITE_SUPABASE_ANON_KEY;
export const supabase=key?createClient(url,key,{auth:{storageKey:'oph.supabase.auth',persistSession:true,autoRefreshToken:true}}):null;
