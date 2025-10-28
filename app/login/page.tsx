"use client";

import Link from 'next/link';
import { useState } from 'react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [status, setStatus] = useState<string | null>(null);

  return (
    <div className="bg-gradient-to-b from-white to-slate-50 pb-24 pt-16">
      <div className="mx-auto flex max-w-3xl flex-col gap-8 px-6 md:flex-row">
        <div className="card flex-1">
          <h1 className="text-2xl font-semibold text-slate-900">Welcome back</h1>
          <p className="mt-2 text-sm text-slate-600">Access your PaySure workspace with secure 2FA.</p>
          <form
            className="mt-6 space-y-4"
            onSubmit={(event) => {
              event.preventDefault();
              setStatus(`Magic link sent to ${email}`);
            }}
          >
            <div>
              <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">Email</label>
              <input value={email} onChange={(event) => setEmail(event.target.value)} type="email" placeholder="finance@company.com" required />
            </div>
            <div>
              <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">Password</label>
              <input value={password} onChange={(event) => setPassword(event.target.value)} type="password" placeholder="••••••••" required />
            </div>
            <button type="submit">Sign in</button>
            {status ? <p className="text-sm text-brand-600">{status}</p> : null}
            <p className="text-xs text-slate-500">
              By continuing you agree to our <a href="#" className="text-brand-600">Terms</a> and <a href="#" className="text-brand-600">Privacy Policy</a>.
            </p>
          </form>
        </div>
        <div className="card flex-1">
          <h2 className="text-xl font-semibold text-slate-900">New to PaySure?</h2>
          <p className="mt-2 text-sm text-slate-600">Create a company account, onboard your team, and activate payment guarantees.</p>
          <Link href="/signup" className="mt-6 inline-flex rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white hover:bg-brand-500">
            Create account
          </Link>
          <div className="mt-8 space-y-3 text-sm text-slate-600">
            <p>• Secure login with 2FA and IP whitelisting</p>
            <p>• Single sign-on for enterprise plans</p>
            <p>• Role-based access for finance, legal, sales</p>
          </div>
        </div>
      </div>
    </div>
  );
}
