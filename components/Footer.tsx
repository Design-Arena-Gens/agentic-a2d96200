import Link from 'next/link';

const footerLinks = [
  {
    title: 'Platform',
    links: [
      { href: '/features', label: 'Features' },
      { href: '/pricing', label: 'Pricing' },
      { href: '/workflow', label: 'Workflow' },
      { href: '/dashboard', label: 'Dashboard' }
    ]
  },
  {
    title: 'Company',
    links: [
      { href: '/about', label: 'About' },
      { href: '/contact', label: 'Contact' },
      { href: '/dashboard/settings', label: 'Subscriptions' }
    ]
  },
  {
    title: 'Resources',
    links: [
      { href: '/developer', label: 'Developer Hub' },
      { href: '/dashboard/reports', label: 'Reports' },
      { href: '/dashboard/legal', label: 'Legal' }
    ]
  }
];

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <p className="text-lg font-semibold text-brand-700">PaySure</p>
            <p className="mt-3 text-sm text-slate-600">
              Trusted B2B payments, smart accounting, and legal escalation workflows unified for modern finance teams.
            </p>
          </div>
          {footerLinks.map((group) => (
            <div key={group.title}>
              <p className="text-sm font-semibold text-slate-900">{group.title}</p>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="hover:text-brand-600">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-col gap-4 border-t border-slate-200 pt-6 text-xs text-slate-500 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} PaySure Technologies. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="#">Privacy Policy</Link>
            <Link href="#">Terms of Service</Link>
            <Link href="#">Security</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
