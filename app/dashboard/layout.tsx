import DashboardSidebar from '../../components/DashboardSidebar';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-gradient-to-b from-white to-slate-50 pb-24 pt-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 lg:flex-row">
        <div className="lg:hidden">
          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex gap-3 text-xs font-semibold text-slate-600">
              {[
                { href: '/dashboard', label: 'Overview' },
                { href: '/dashboard/accounting', label: 'Accounting' },
                { href: '/dashboard/paysure', label: 'PaySure' },
                { href: '/dashboard/payments', label: 'Payments' },
                { href: '/dashboard/inventory', label: 'Inventory' },
                { href: '/dashboard/orders', label: 'Orders' },
                { href: '/dashboard/payroll', label: 'Payroll' },
                { href: '/dashboard/reports', label: 'Reports' },
                { href: '/dashboard/legal', label: 'Legal' },
                { href: '/dashboard/rewards', label: 'Rewards' },
                { href: '/dashboard/integrations', label: 'Integrations' },
                { href: '/dashboard/settings', label: 'Settings' },
                { href: '/dashboard/security', label: 'Security' },
                { href: '/dashboard/admin', label: 'Admin' },
                { href: '/dashboard/ai', label: 'AI' },
                { href: '/dashboard/year-end', label: 'Year-End' },
                { href: '/dashboard/developer', label: 'Developer' },
                { href: '/dashboard/compliance', label: 'Compliance' }
              ].map((link) => (
                <a key={link.href} href={link.href} className="whitespace-nowrap rounded-full bg-slate-100 px-4 py-2 hover:bg-brand-50 hover:text-brand-600">
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="hidden w-64 lg:block">
          <DashboardSidebar />
        </div>
        <div className="flex-1 space-y-6">
          {children}
        </div>
      </div>
    </div>
  );
}
