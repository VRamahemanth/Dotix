import { NextRequest, NextResponse } from "next/server";

// For simplicity, we'll use a temporary in-memory array
let users: { email: string; password: string }[] = [];

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json({ message: "All fields are required" }, { status: 400 });
    }

    // Check if user already exists
    const exists = users.find((u) => u.email === email);
    if (exists) {
      return NextResponse.json({ message: "User already exists" }, { status: 400 });
    }

    // Store user (in memory)
    users.push({ email, password });

    return NextResponse.json({ success: true, user: { email } });
  } catch (err) {
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}
