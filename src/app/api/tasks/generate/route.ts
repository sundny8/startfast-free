import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { platform, prompt, imageUrl } = body;

    if (!imageUrl) {
      return NextResponse.json({ error: "Source image is required" }, { status: 400 });
    }

    // Mock processing delay
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Mock generated task ID and image result
    const taskId = Math.random().toString(36).substring(7);
    const resultImageUrl = "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80";

    return NextResponse.json({
      success: true,
      taskId,
      image: resultImageUrl,
      pointsDeducted: 10,
      balanceRemaining: 110,
    });
  } catch (error) {
    console.error("Task generation error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
