import { createAdminClient, hasServiceRole } from "@/lib/supabase/admin";

/** A tabela de leads responde? Sem ela o formulário não aparece aberto. */
export async function waitlistAvailable(): Promise<boolean> {
  if (!hasServiceRole()) return false;
  try {
    const { error } = await createAdminClient().from("mentorship_waitlist_leads").select("id,utm_source,utm_medium,utm_campaign", { head: true }).limit(0);
    return !error;
  } catch {
    return false;
  }
}
