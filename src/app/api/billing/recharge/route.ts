import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { amountCents, planType } = body;

    // Mock processing delay for payment
    await new Promise((resolve) => setTimeout(resolve, 1500));

    return NextResponse.json({
      success: true,
      orderId: `ORD-${Math.random().toString(36).substring(7).toUpperCase()}`,
      pointsAdded: planType === "Growth Pack" ? 200 : 1500,
      newBalance: 320,
    });
  } catch (error) {
    console.error("Recharge failed:", error);
    return NextResponse.json({ error: "Billing Error" }, { status: 500 });
  }
}
