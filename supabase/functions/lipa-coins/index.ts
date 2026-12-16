import { serve } from "https://deno.land/std@0.224.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const cors = { "Access-Control-Allow-Origin": Deno.env.get("APP_ORIGIN") || "*", "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type", "Access-Control-Allow-Methods": "POST, OPTIONS", "Content-Type": "application/json" };
const packages: Record<string, { coins: number; amountTzs: number }> = {
  pkg_100: { coins: 100, amountTzs: 1000 },
  pkg_300: { coins: 300, amountTzs: 2500 },
  pkg_700: { coins: 700, amountTzs: 5000 },
};
const reply = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: cors });

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return reply({ error: "Method not allowed" }, 405);
  try {
    const authHeader = req.headers.get("Authorization");
    if (!authHeader?.startsWith("Bearer ")) return reply({ error: "Authentication required" }, 401);
    const url = Deno.env.get("SUPABASE_URL");
    const anon = Deno.env.get("SUPABASE_ANON_KEY");
    const service = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (!url || !anon || !service) return reply({ error: "Server environment is incomplete" }, 500);
    const userClient = createClient(url, anon, { global: { headers: { Authorization: authHeader } } });
    const { data: { user }, error: userError } = await userClient.auth.getUser();
    if (userError || !user) return reply({ error: "Invalid session" }, 401);
    const { packageId, phone, network } = await req.json();
    const pack = packages[String(packageId || "")];
    if (!pack) return reply({ error: "Unknown coin package" }, 400);
    if (!phone || String(phone).length < 8 || !network) return reply({ error: "Valid phone and network are required" }, 400);

    const admin = createClient(url, service);
    const reference = `SAM-${crypto.randomUUID()}`;
    const { data: tx, error } = await admin.from("coin_transactions").insert({
      user_id: user.id, coins_added: pack.coins, amount_tzs: pack.amountTzs,
      phone: String(phone).slice(0, 32), network: String(network).slice(0, 40),
      provider_ref: reference, status: "PENDING"
    }).select("id,provider_ref,coins_added,amount_tzs,status").single();
    if (error) throw error;
    // No Coins are credited here. A real provider checkout and signed success webhook must complete the payment.
    return reply({ ok: true, status: "PENDING", reference: tx.provider_ref, transactionId: tx.id,
      coins: tx.coins_added, amountTzs: tx.amount_tzs,
      message: "Payment intent created. Complete payment with the configured provider; Coins are credited only after verified confirmation." }, 202);
  } catch (error) {
    return reply({ error: error instanceof Error ? error.message : "Unexpected server error" }, 500);
  }
});
