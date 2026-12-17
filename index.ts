// Supabase Edge Function scaffold. Deploy with Supabase CLI.
// Configure secrets in Supabase, never in browser JavaScript.
import { serve } from "https://deno.land/std@0.224.0/http/server.ts";
serve(async (req) => {
  if (req.method !== "POST") return new Response("Method not allowed", { status: 405 });
  const token = Deno.env.get("WHATSAPP_ACCESS_TOKEN");
  const phoneId = Deno.env.get("WHATSAPP_PHONE_NUMBER_ID");
  if (!token || !phoneId) return Response.json({ error: "WhatsApp secrets are not configured" }, { status: 500 });
  // TODO: Add authenticated caller verification, template payload construction,
  // and server-side recipient selection before enabling sends.
  return Response.json({ ok: false, message: "Scaffold only: add approved templates and secure caller verification before sending." }, { status: 501 });
});
