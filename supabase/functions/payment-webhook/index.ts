import { serve } from "https://deno.land/std@0.224.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });
serve(async (req) => {
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);
  try {
    const secret = Deno.env.get("PAYMENT_PROVIDER_WEBHOOK_SECRET");
    const supplied = req.headers.get("x-webhook-secret");
    if (!secret || !supplied || supplied !== secret) return json({ error: "Webhook authentication failed" }, 401);
    const url = Deno.env.get("SUPABASE_URL");
    const service = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (!url || !service) return json({ error: "Server environment is incomplete" }, 500);
    const admin = createClient(url, service);
    const payload = await req.json();
    const reference = String(payload.reference || payload.transid || payload.order_id || "");
    const eventId = String(payload.event_id || payload.id || "");
    const status = String(payload.status || payload.payment_status || "").toUpperCase();
    if (!reference || !eventId) return json({ error: "reference and unique event_id are required" }, 400);
    const { data: tx, error: txError } = await admin.from("coin_transactions").select("id,status").eq("provider_ref", reference).maybeSingle();
    if (txError) throw txError;
    if (!tx) return json({ error: "Transaction not found" }, 404);
    const { error: eventError } = await admin.from("payment_events").insert({ provider: "configured-provider", provider_event_id: eventId, reference, payload });
    if (eventError && !String(eventError.code).includes("23505")) throw eventError;
    if (["PAID", "SUCCESS", "SUCCESSFUL", "COMPLETED"].includes(status)) {
      const { data, error } = await admin.rpc("credit_verified_coin_payment", { p_transaction_id: tx.id });
      if (error) throw error;
      await admin.from("payment_events").update({ processed_at: new Date().toISOString() }).eq("provider", "configured-provider").eq("provider_event_id", eventId);
      return json({ received: true, result: data });
    }
    if (["FAILED", "CANCELLED", "EXPIRED"].includes(status) && tx.status === "PENDING") {
      await admin.from("coin_transactions").update({ status: "FAILED" }).eq("id", tx.id).eq("status", "PENDING");
    }
    return json({ received: true, status: "recorded" });
  } catch (error) {
    return json({ error: error instanceof Error ? error.message : "Unexpected server error" }, 500);
  }
});
