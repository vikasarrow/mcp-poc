import { NextRequest, NextResponse } from "next/server";

// Simple in-memory storage for the auth token
let authToken: string | null = null;

export async function GET() {
  return NextResponse.json({ token: authToken });
}

export async function POST(request: NextRequest) {
  try {
    const { token } = await request.json();
    authToken = token;
    return NextResponse.json({ success: true, message: "Token updated" });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Invalid request" },
      { status: 400 }
    );
  }
}

export async function DELETE() {
  authToken = null;
  return NextResponse.json({ success: true, message: "Token cleared" });
} 