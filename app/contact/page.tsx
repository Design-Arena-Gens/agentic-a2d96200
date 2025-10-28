"use client";

import { useState } from 'react';

const offices = [
  {
    city: 'Bengaluru',
    address: '3rd Floor, Innov8 Towers, Church Street, Bengaluru 560001',
    phone: '+91 80 5555 9100'
  },
  {
    city: 'Mumbai',
    address: 'Unit 12, BKC Tech Park, Bandra Kurla Complex, Mumbai 400051',
    phone: '+91 22 5555 9200'
  }
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="bg-gradient-to-b from-white to-slate-50 pb-24 pt-16">
      <div className="mx-auto max-w-5xl px-6">
        <span className="pill">Contact</span>
        <h1 className="mt-4 text-4xl font-semibold text-slate-900">We are here to help accelerate your trust</h1>
        <p className="mt-4 text-base text-slate-600">
          Speak with our specialists about onboarding, PaySure guarantees, enterprise upgrades, or partner collaborations.
        </p>
      </div>

      <div className="mx-auto mt-10 grid max-w-5xl gap-8 px-6 md:grid-cols-[2fr,1fr]">
        <div className="card">
          <h2 className="text-xl font-semibold text-slate-900">Send us a message</h2>
          <p className="mt-2 text-sm text-slate-600">Our team responds in under 24 hours on business days.</p>
          <form
            className="mt-6 space-y-4"
            onSubmit={(event) => {
              event.preventDefault();
              setSubmitted(true);
            }}
          >
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">Name</label>
                <input type="text" placeholder="Priya Sharma" required />
              </div>
              <div>
                <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">Email</label>
                <input type="email" placeholder="priya@company.com" required />
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">Phone</label>
                <input type="tel" placeholder="+91 98765 43210" />
              </div>
              <div>
                <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">Company</label>
                <input type="text" placeholder="Acme Manufacturing" required />
              </div>
            </div>
            <div>
              <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">How can we help?</label>
              <select defaultValue="">
                <option value="" disabled>
                  Select interest
                </option>
                <option>Onboarding & setup</option>
                <option>PaySure guarantees</option>
                <option>Legal escalation</option>
                <option>Developer APIs</option>
                <option>Partnerships</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">Message</label>
              <textarea rows={4} placeholder="Tell us about your business and requirements." />
            </div>
            <button type="submit">Submit</button>
            {submitted ? <p className="text-sm text-brand-600">Thanks! Our team will reach out shortly.</p> : null}
          </form>
        </div>
        <div className="space-y-4">
          <div className="card">
            <h3 className="text-lg font-semibold text-slate-900">Sales & Support</h3>
            <p className="mt-3 text-sm text-slate-600">Reach us via email or phone.</p>
            <p className="mt-4 text-sm font-semibold text-brand-600">support@paysure.co</p>
            <p className="text-sm text-brand-600">+91 44 5555 9300</p>
          </div>
          <div className="card">
            <h3 className="text-lg font-semibold text-slate-900">Offices</h3>
            <ul className="mt-4 space-y-4 text-sm text-slate-600">
              {offices.map((office) => (
                <li key={office.city}>
                  <p className="font-semibold text-slate-900">{office.city}</p>
                  <p>{office.address}</p>
                  <p className="text-brand-600">{office.phone}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="card">
            <h3 className="text-lg font-semibold text-slate-900">Legal & Escalation Desk</h3>
            <p className="mt-3 text-sm text-slate-600">escalations@paysure.co</p>
            <p className="text-sm text-brand-600">+91 11 5555 9400</p>
          </div>
        </div>
      </div>
    </div>
  );
}
