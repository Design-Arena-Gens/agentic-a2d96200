"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const sections = [
  { href: '/dashboard', label: 'Overview' },
  { href: '/dashboard/accounting', label: 'Accounting' },
  { href: '/dashboard/paysure', label: 'PaySure Deals' },
  { href: '/dashboard/payments', label: 'Payments' },
  { href: '/dashboard/inventory', label: 'Inventory' },
  { href: '/dashboard/orders', label: 'Orders' },
  { href: '/dashboard/payroll', label: 'Payroll' },
  { href: '/dashboard/reports', label: 'Reports' },
  { href: '/dashboard/legal', label: 'Legal & Escalation' },
  { href: '/dashboard/rewards', label: 'Rewards' },
  { href: '/dashboard/integrations', label: 'Integrations' },
  { href: '/dashboard/settings', label: 'Settings' },
  { href: '/dashboard/security', label: 'Security' },
  { href: '/dashboard/admin', label: 'Admin Console' },
  { href: '/dashboard/ai', label: 'AI Insights' },
  { href: '/dashboard/year-end', label: 'Year-End' },
  { href: '/dashboard/developer', label: 'Developer Hub' },
  { href: '/dashboard/compliance', label: 'Enterprise Compliance' }
];

export default function DashboardSidebar() {
  const pathname = usePathname();

  return (
    <aside className="sticky top-24 h-[calc(100vh-6rem)] w-full overflow-y-auto rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Navigation</p>
      <nav className="mt-4 space-y-2 text-sm">
        {sections.map((section) => (
          <Link
            key={section.href}
            href={section.href}
            className={`block rounded-lg px-3 py-2 transition ${
              pathname === section.href ? 'bg-brand-50 text-brand-700' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            {section.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
