import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "", {
  apiVersion: "2025-01-27.acacia",
});

export async function POST(req: NextRequest) {
  try {
    const { documentType, companyName, projectName } = await req.json();

    const prices: Record<string, number> = {
      sssp: 14900, // $149.00 in cents
      iipp: 9900,
      fall_protection: 7900,
      hazcom: 7900,
      eap: 4900,
    };

    const priceAmount = prices[documentType] || 14900;

    const documentNames: Record<string, string> = {
      sssp: "Site-Specific Safety Plan (SSSP)",
      iipp: "Injury & Illness Prevention Program (IIPP)",
      fall_protection: "Fall Protection Plan",
      hazcom: "Hazard Communication Program",
      eap: "Emergency Action Plan",
    };

    const docName = documentNames[documentType] || "Safety Document";

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: docName,
              description: `Professional OSHA-compliant ${docName} for ${companyName} — ${projectName}`,
            },
            unit_amount: priceAmount,
          },
          quantity: 1,
        },
      ],
      mode: "payment",
      success_url: `${req.nextUrl.origin}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${req.nextUrl.origin}/generate/sssp?canceled=true`,
      metadata: {
        documentType,
        companyName,
        projectName,
      },
    });

    return NextResponse.json({ url: session.url });
  } catch (error: unknown) {
    console.error("Stripe error:", error);
    const errorMessage = error instanceof Error ? error.message : "Payment failed";
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
