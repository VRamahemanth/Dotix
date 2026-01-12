"use client";

import { useState } from "react";
import AuthCard from "@/components/AuthCard";
import Button from "@/components/Button";
import Link from "next/link";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password) {
      setError("All fields are required");
      return;
    }

    setError("");
    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Login failed");

      console.log("Logged in:", data);
      // redirect or store token here
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <AuthCard title="Login to Dotix">
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && <p className="text-red-500 text-center">{error}</p>}
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-500"
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-500"
        />
        <Button text="Login" />
        <p className="text-sm text-center">
          Don’t have an account?{" "}
          <Link href="/register" className="underline">Register</Link>
        </p>
      </form>
    </AuthCard>
  );
}
