import * as SecureStore from 'expo-secure-store';
import { createClient } from '@supabase/supabase-js';


const supaUrl = "https://exjlgdriynxnlpvyocdw.supabase.co";
const supaKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImV4amxnZHJpeW54bmxwdnlvY2R3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE2NjYyODUxNzAsImV4cCI6MTk4MTg2MTE3MH0.gb6SxuBvq8-_6UOn-EWq1nwiXalKv52ntxZQJdd2BIs";


export const supabase = createClient(supaUrl, supaKey, {
    auth: {
      storage: SecureStore,
      autoRefreshToken: true, 
      persistSession: true,
      detectSessionInUrl: false,
    },
  })