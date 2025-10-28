"use client";

import { useState } from 'react';

const onboardingSteps = [
  {
    title: 'Verify account',
    description: 'Confirm OTP sent to your email / mobile to activate PaySure workspace.',
    checklist: ['Enter 6-digit OTP', 'Enable authenticator app backup', 'Set security questions']
  },
  {
    title: 'Company profile',
    description: 'Fill legal identifiers and branding so invoices stay compliant.',
    checklist: ['Business name & logo', 'GSTIN, PAN, CIN validation', 'Registered and operational addresses']
  },
  {
    title: 'Banking setup',
    description: 'Connect payout accounts for collections and disbursements.',
    checklist: ['Primary current account', 'IFSC & branch details', 'Select company type (Seller / Buyer / Both)']
  },
  {
    title: 'Team & roles',
    description: 'Invite colleagues and grant RBAC roles for finance, sales, and legal.',
    checklist: ['Admin, Accountant, Sales roles', 'Set approval thresholds', 'Configure notification preferences']
  },
  {
    title: 'Opening balances',
    description: 'Import ledgers, stock, and outstanding invoices to begin on PaySure with context.',
    checklist: ['Upload Tally/Excel CSV', 'Map ledger names to PaySure defaults', 'Review trial balance preview']
  }
];

export default function OnboardingPage() {
  const [step, setStep] = useState(0);
  const progress = ((step + 1) / onboardingSteps.length) * 100;

  return (
    <div className="bg-gradient-to-b from-white to-slate-50 pb-24 pt-16">
      <div className="mx-auto max-w-5xl px-6">
        <span className="pill">Onboarding</span>
        <h1 className="mt-4 text-4xl font-semibold text-slate-900">Guided setup for PaySure success</h1>
        <p className="mt-4 text-base text-slate-600">
          Complete the checklist to create your company record, configure ledgers, onboard the team, and activate PaySure payment guarantees.
        </p>
      </div>

      <div className="mx-auto mt-10 max-w-5xl px-6">
        <div className="card">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-brand-600">Step {step + 1} of {onboardingSteps.length}</p>
              <h2 className="mt-2 text-2xl font-semibold text-slate-900">{onboardingSteps[step].title}</h2>
              <p className="mt-3 text-sm text-slate-600">{onboardingSteps[step].description}</p>
            </div>
            <p className="text-sm font-semibold text-brand-600">{Math.round(progress)}% complete</p>
          </div>
          <div className="mt-6 h-2 w-full rounded-full bg-slate-100">
            <div className="h-full rounded-full bg-brand-500 transition-all" style={{ width: `${progress}%` }} />
          </div>

          <div className="mt-6 space-y-3 text-sm text-slate-600">
            {onboardingSteps[step].checklist.map((item) => (
              <div key={item} className="flex gap-3 rounded-xl border border-slate-200 bg-white p-4">
                <span className="mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-brand-50 text-xs font-semibold text-brand-600">
                  ✓
                </span>
                {item}
              </div>
            ))}
          </div>

          <div className="mt-8 flex items-center justify-between">
            <button
              type="button"
              className="rounded-full border border-brand-200 bg-transparent px-5 py-2 text-sm font-semibold text-brand-600 hover:border-brand-300"
              onClick={() => setStep((prev) => Math.max(prev - 1, 0))}
              disabled={step === 0}
            >
              Previous
            </button>
            <button
              type="button"
              className="rounded-full bg-brand-600 px-6 py-2 text-sm font-semibold text-white hover:bg-brand-500"
              onClick={() => setStep((prev) => (prev === onboardingSteps.length - 1 ? prev : prev + 1))}
            >
              {step === onboardingSteps.length - 1 ? 'Review summary' : 'Next step'}
            </button>
          </div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <div className="card">
            <p className="text-sm font-semibold text-slate-900">Default ledgers created</p>
            <p className="mt-2 text-xs text-slate-500">Cash, Bank, Sales, Purchase, Capital, GST, Payroll, Expenses</p>
          </div>
          <div className="card">
            <p className="text-sm font-semibold text-slate-900">Template items & taxes</p>
            <p className="mt-2 text-xs text-slate-500">Industry-specific GST rates, HSN/SAC codes, service templates</p>
          </div>
          <div className="card">
            <p className="text-sm font-semibold text-slate-900">Team invites</p>
            <p className="mt-2 text-xs text-slate-500">Admins receive 2FA prompts, accountants get ledger access, sales view invoices</p>
          </div>
        </div>
      </div>
    </div>
  );
}
