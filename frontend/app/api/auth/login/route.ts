import { NextRequest, NextResponse } from "next/server";

// Use the same in-memory array
// In production, replace with a database
let users: { email: string; password: string }[] = [];

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json({ message: "All fields are required" }, { status: 400 });
    }

    // Find user
    const user = users.find((u) => u.email === email && u.password === password);
    if (!user) {
      return NextResponse.json({ message: "Invalid credentials" }, { status: 401 });
    }

    return NextResponse.json({ success: true, user: { email } });
  } catch (err) {
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}
