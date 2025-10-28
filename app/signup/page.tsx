"use client";

import Link from 'next/link';
import { useMemo, useState } from 'react';

const steps = [
  {
    title: 'Create login credentials',
    fields: ['Work email', 'Password', 'Mobile number for OTP']
  },
  {
    title: 'Verify identity',
    fields: ['Enter OTP from email/SMS', 'Set backup authenticator']
  },
  {
    title: 'Company details',
    fields: ['Business name', 'GSTIN', 'PAN', 'CIN', 'Registered address', 'Upload company logo']
  },
  {
    title: 'Banking & roles',
    fields: ['Primary bank account', 'IFSC', 'Account type', 'Select company type: Seller / Buyer / Both', 'Invite team members and assign roles']
  },
  {
    title: 'Opening balances',
    fields: ['Upload CSV from Tally/Excel (optional)', 'Review auto-created ledgers and items']
  }
];

export default function SignupPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [completed, setCompleted] = useState(false);

  const progress = useMemo(() => Math.round(((currentStep + 1) / steps.length) * 100), [currentStep]);

  const handleNext = () => {
    if (currentStep === steps.length - 1) {
      setCompleted(true);
    } else {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 0));
  };

  return (
    <div className="bg-gradient-to-b from-white to-slate-50 pb-24 pt-16">
      <div className="mx-auto max-w-4xl px-6">
        <span className="pill">Create your PaySure account</span>
        <h1 className="mt-4 text-4xl font-semibold text-slate-900">Onboard your company in minutes</h1>
        <p className="mt-4 text-base text-slate-600">
          Build your workspace, invite team members, and activate PaySure guarantees across every invoice.
        </p>
      </div>

      <div className="mx-auto mt-10 max-w-4xl px-6">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-brand-600">Step {currentStep + 1} of {steps.length}</p>
              <h2 className="mt-2 text-2xl font-semibold text-slate-900">{steps[currentStep].title}</h2>
            </div>
            <p className="text-sm font-semibold text-brand-600">{progress}% complete</p>
          </div>
          <div className="mt-6 h-2 w-full rounded-full bg-slate-100">
            <div className="h-full rounded-full bg-brand-500 transition-all" style={{ width: `${progress}%` }} />
          </div>

          <div className="mt-6 space-y-4">
            {steps[currentStep].fields.map((field) => (
              <div key={field}>
                <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">{field}</label>
                <input placeholder={field} />
              </div>
            ))}
          </div>

          <div className="mt-8 flex items-center justify-between">
            <button type="button" className="rounded-full border border-brand-200 bg-transparent px-5 py-2 text-sm font-semibold text-brand-600 hover:border-brand-300" onClick={handlePrev} disabled={currentStep === 0}>
              Previous
            </button>
            <button type="button" className="rounded-full bg-brand-600 px-6 py-2 text-sm font-semibold text-white hover:bg-brand-500" onClick={handleNext}>
              {currentStep === steps.length - 1 ? 'Finish onboarding' : 'Continue'}
            </button>
          </div>

          {completed ? (
            <div className="mt-6 rounded-lg bg-brand-50 p-4 text-sm text-brand-700">
              <p className="font-semibold">Success! Your company workspace is ready.</p>
              <p className="mt-2">
                We generated default ledgers (Cash, Bank, Sales, Purchase, Capital), starter items, tax templates, and invited your team.
                Head to the dashboard to view quick stats and launch PaySure deals.
              </p>
              <Link href="/dashboard" className="mt-4 inline-flex rounded-full bg-brand-600 px-5 py-2 text-xs font-semibold text-white hover:bg-brand-500">
                Go to dashboard
              </Link>
            </div>
          ) : null}
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <div className="card">
            <p className="text-sm font-semibold text-slate-900">Secure verification</p>
            <p className="mt-2 text-xs text-slate-600">OTP verification and 2FA enforcement keep your workspace safe.</p>
          </div>
          <div className="card">
            <p className="text-sm font-semibold text-slate-900">Smart defaults</p>
            <p className="mt-2 text-xs text-slate-600">We auto-create ledgers, items, and GST templates mapped to your industry.</p>
          </div>
          <div className="card">
            <p className="text-sm font-semibold text-slate-900">Guided import</p>
            <p className="mt-2 text-xs text-slate-600">Import opening balances from Tally/Excel with instant validations.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
