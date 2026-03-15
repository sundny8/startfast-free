import { NextResponse } from "next/server";

export async function GET() {
  // Mock history data
  const mockHistory = [
    {
      id: "1",
      imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80",
      platform: "TEMU",
      createdAt: new Date().toISOString(),
    },
    {
      id: "2",
      imageUrl: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=400&q=80",
      platform: "Shopee",
      createdAt: new Date(Date.now() - 86400000).toISOString(),
    },
     {
      id: "3",
      imageUrl: "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=400&q=80",
      platform: "Lazada",
      createdAt: new Date(Date.now() - 172800000).toISOString(),
    }
  ];

  return NextResponse.json({
    success: true,
    history: mockHistory
  });
}
