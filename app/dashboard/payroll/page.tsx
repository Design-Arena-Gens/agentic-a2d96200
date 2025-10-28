import { payrollSteps } from '../../../lib/data';

const employees = [
  { name: 'Neha Kapoor', role: 'Accountant', salary: '₹65,000', bank: 'HDFC Bank', status: 'Active' },
  { name: 'Rohit Sinha', role: 'Sales Manager', salary: '₹82,000', bank: 'ICICI Bank', status: 'Active' },
  { name: 'Ananya Gupta', role: 'Legal Associate', salary: '₹72,500', bank: 'Axis Bank', status: 'Probation' }
];

const payrollSummary = [
  { label: 'Employees processed', value: '42' },
  { label: 'Net salary payable', value: '₹28,45,000' },
  { label: 'Statutory deductions', value: '₹4,10,000' },
  { label: 'Bank disbursals pending', value: '₹3,20,000' }
];

export default function PayrollPage() {
  return (
    <div className="space-y-6">
      <div className="card">
        <h1 className="text-2xl font-semibold text-slate-900">Payroll & HR</h1>
        <p className="mt-2 text-sm text-slate-600">
          Manage employees, attendance, payroll processing, and payouts with automatic ledger postings and compliance-ready reports.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card">
          <h2 className="text-lg font-semibold text-slate-900">Employee master</h2>
          <div className="mt-4 overflow-hidden rounded-xl border border-slate-200">
            <table className="min-w-full divide-y divide-slate-200 text-sm">
              <thead className="bg-slate-100 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-4 py-3 text-left">Employee</th>
                  <th className="px-4 py-3 text-left">Role</th>
                  <th className="px-4 py-3 text-right">Salary</th>
                  <th className="px-4 py-3 text-left">Bank</th>
                  <th className="px-4 py-3 text-left">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white text-slate-600">
                {employees.map((employee) => (
                  <tr key={employee.name}>
                    <td className="px-4 py-3 font-medium text-slate-900">{employee.name}</td>
                    <td className="px-4 py-3">{employee.role}</td>
                    <td className="px-4 py-3 text-right font-semibold text-slate-900">{employee.salary}</td>
                    <td className="px-4 py-3">{employee.bank}</td>
                    <td className="px-4 py-3 text-xs text-brand-600">{employee.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="card">
          <h2 className="text-lg font-semibold text-slate-900">Payroll summary (July)</h2>
          <div className="mt-4 space-y-3 text-sm text-slate-600">
            {payrollSummary.map((item) => (
              <div key={item.label} className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4">
                <p className="font-semibold text-slate-900">{item.label}</p>
                <p className="text-sm font-semibold text-brand-600">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card">
        <h2 className="text-lg font-semibold text-slate-900">Payroll processing flow</h2>
        <ol className="mt-4 space-y-3 text-sm text-slate-600">
          {payrollSteps.map((step, index) => (
            <li key={step} className="flex gap-3">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-100 text-xs font-semibold text-brand-600">
                {index + 1}
              </span>
              {step}
            </li>
          ))}
        </ol>
      </div>

      <div className="card">
        <h2 className="text-lg font-semibold text-slate-900">Compliance checklist</h2>
        <ul className="mt-4 grid gap-3 text-sm text-slate-600 md:grid-cols-2">
          <li className="rounded-xl border border-slate-200 p-4">EPF & ESIC challan auto-generated with due dates.</li>
          <li className="rounded-xl border border-slate-200 p-4">Payroll journal posts Salary Expense → Salary Payable automatically.</li>
          <li className="rounded-xl border border-slate-200 p-4">Disburse salaries via connected bank module with approval workflow.</li>
          <li className="rounded-xl border border-slate-200 p-4">Payslips available as PDF with digital signature & QR trace.</li>
        </ul>
      </div>
    </div>
  );
}
