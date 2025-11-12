'use client';

import { useState } from 'react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    // Supabase sign-in logic will go here
    alert('Sign-in logic not implemented yet.');
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    // Supabase sign-up logic will go here
    alert('Sign-up logic not implemented yet.');
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50">
      <div className="w-full max-w-md rounded-xl border border-gray-200 bg-white p-8 shadow-lg">
        <h1 className="mb-6 text-center text-3xl font-bold text-gray-800">
          AiitBet
        </h1>
        <form>
          <div className="mb-4">
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-medium text-gray-600"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-gray-300 p-3 transition focus:border-blue-500 focus:ring-blue-500"
              placeholder="you@example.com"
              required
            />
          </div>
          <div className="mb-6">
            <label
              htmlFor="password"
              className="mb-2 block text-sm font-medium text-gray-600"
            >
              Password
            </label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-gray-300 p-3 transition focus:border-blue-500 focus:ring-blue-500"
              placeholder="••••••••"
              required
            />
          </div>
          <div className="flex flex-col space-y-3">
            <button
              onClick={handleSignIn}
              className="w-full rounded-full bg-blue-500 p-3 text-white transition hover:bg-blue-600"
            >
              Sign In
            </button>
            <button
              onClick={handleSignUp}
              className="w-full rounded-full bg-gray-600 p-3 text-white transition hover:bg-gray-700"
            >
              Sign Up
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}