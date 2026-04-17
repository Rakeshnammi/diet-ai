import { NextResponse } from 'next/server';

export async function GET() {
  const mockHistory = [
    {
      id: "scan_1",
      date: "2026-04-10T12:00:00Z",
      totalCalories: 850,
      imagePreview: "mock_url_1",
      items: ["Burger", "Fries"]
    },
    {
      id: "scan_2",
      date: "2026-04-11T09:30:00Z",
      totalCalories: 420,
      imagePreview: "mock_url_2",
      items: ["Oatmeal", "Banana", "Coffee"]
    }
  ];
  return NextResponse.json(mockHistory);
}
