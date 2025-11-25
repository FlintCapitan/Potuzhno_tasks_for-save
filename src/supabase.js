import { createClient } from "@supabase/supabase-js";


const projectUrl = "https://kmygmuvwixahkhowrqzm.supabase.co";
const secretKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtteWdtdXZ3aXhhaGtob3dycXptIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg4MTQyNTksImV4cCI6MjA3NDM5MDI1OX0.jqhUX60cGRLhSSUvOvXMhyn4TxCrfZs34NTnl6B-paM";

export const supabase = createClient(projectUrl, secretKey);