import { NextResponse } from 'next/server';

export async function GET() {
  const mockUser = {
    id: "usr_12345",
    name: "Demo User",
    email: "demo@example.com",
    preferences: {
      theme: "dark",
      dietType: "balanced"
    }
  };
  return NextResponse.json(mockUser);
}
