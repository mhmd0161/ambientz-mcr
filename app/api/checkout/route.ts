import { NextResponse } from "next/server";
import Stripe from "stripe";

interface ServiceLine {
  id: string;
  name: string;
  fromPrice: number;
}

interface CheckoutBody {
  services: ServiceLine[];
  vehicle: { make: string; model: string; year: string };
  date: string;
  customer: { name: string; email: string; phone: string };
  depositGbp: number;
}

export async function POST(req: Request) {
  const body = (await req.json()) as Partial<CheckoutBody>;

  if (!body.services?.length || !body.customer?.email || !body.depositGbp) {
    return NextResponse.json(
      { error: "Missing required fields" },
      { status: 400 },
    );
  }

  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

  // DEMO MODE: if no real Stripe key is set, redirect straight to /book/success
  // so the client can see the full flow without needing a Stripe account yet.
  const secret = process.env.STRIPE_SECRET_KEY;
  if (!secret || secret.includes("replace_me")) {
    return NextResponse.json({ url: `${siteUrl}/book/success?demo=1` });
  }

  try {
    const stripe = new Stripe(secret, { apiVersion: "2024-06-20" });

    const summary = body.services.map((s) => s.name).join(", ");
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      payment_method_types: ["card"],
      customer_email: body.customer.email,
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: "gbp",
            unit_amount: body.depositGbp * 100,
            product_data: {
              name: `Ambientz MCR — Booking deposit`,
              description: `${summary} · ${body.vehicle?.year ?? ""} ${body.vehicle?.make ?? ""} ${body.vehicle?.model ?? ""} · Drop-off ${body.date}`,
            },
          },
        },
      ],
      metadata: {
        services: body.services.map((s) => s.id).join(","),
        make: body.vehicle?.make ?? "",
        model: body.vehicle?.model ?? "",
        year: body.vehicle?.year ?? "",
        date: body.date ?? "",
        phone: body.customer.phone,
      },
      success_url: `${siteUrl}/book/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${siteUrl}/book?cancelled=1`,
    });

    return NextResponse.json({ url: session.url });
  } catch (e) {
    console.error("Stripe checkout failed", e);
    return NextResponse.json(
      { error: "Could not create checkout session" },
      { status: 500 },
    );
  }
}
