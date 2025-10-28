import { orderFlows } from '../../../lib/data';

const salesPipeline = [
  { stage: 'Sales Orders', count: 14, value: '₹26,40,000' },
  { stage: 'Deliveries', count: 9, value: '₹18,20,000' },
  { stage: 'Invoices', count: 8, value: '₹16,90,000' },
  { stage: 'Payments', count: 6, value: '₹12,80,000' }
];

const purchasePipeline = [
  { stage: 'Purchase Orders', count: 11, value: '₹13,10,000' },
  { stage: 'GRN Pending', count: 4, value: '₹3,40,000' },
  { stage: 'Invoiced', count: 5, value: '₹5,75,000' },
  { stage: 'Paid', count: 3, value: '₹3,20,000' }
];

export default function OrdersPage() {
  return (
    <div className="space-y-6">
      <div className="card">
        <h1 className="text-2xl font-semibold text-slate-900">Orders & Fulfillment</h1>
        <p className="mt-2 text-sm text-slate-600">
          Track sales and purchase orders from creation to payment, including delivery, GRN, job work, and PaySure guarantees.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card">
          <h2 className="text-lg font-semibold text-slate-900">Sales order pipeline</h2>
          <div className="mt-4 space-y-3 text-sm text-slate-600">
            {salesPipeline.map((stage) => (
              <div key={stage.stage} className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4">
                <div>
                  <p className="font-semibold text-slate-900">{stage.stage}</p>
                  <p className="text-xs text-slate-500">{stage.count} documents</p>
                </div>
                <p className="text-sm font-semibold text-brand-600">{stage.value}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="card">
          <h2 className="text-lg font-semibold text-slate-900">Purchase order pipeline</h2>
          <div className="mt-4 space-y-3 text-sm text-slate-600">
            {purchasePipeline.map((stage) => (
              <div key={stage.stage} className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4">
                <div>
                  <p className="font-semibold text-slate-900">{stage.stage}</p>
                  <p className="text-xs text-slate-500">{stage.count} documents</p>
                </div>
                <p className="text-sm font-semibold text-brand-600">{stage.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {orderFlows.map((flow) => (
          <div key={flow.flow} className="card">
            <p className="text-sm font-semibold text-slate-900">{flow.flow}</p>
            <ol className="mt-3 space-y-2 text-xs text-slate-500">
              {flow.stages.map((stage) => (
                <li key={stage} className="flex gap-2">
                  <span className="text-brand-600">→</span>
                  {stage}
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>

      <div className="card">
        <h2 className="text-lg font-semibold text-slate-900">PaySure integration with orders</h2>
        <ul className="mt-3 grid gap-3 text-sm text-slate-600 md:grid-cols-2">
          <li className="rounded-xl border border-slate-200 p-4">Sales orders can trigger PaySure guarantee on invoice conversion automatically.</li>
          <li className="rounded-xl border border-slate-200 p-4">Delivery confirmations update inventory and notify buyers via WhatsApp rich templates.</li>
          <li className="rounded-xl border border-slate-200 p-4">Purchase orders sync with GRN to capture stock and auto-create purchase invoice drafts.</li>
          <li className="rounded-xl border border-slate-200 p-4">Job work modules track inward/outward materials with compliance-ready challans.</li>
        </ul>
      </div>
    </div>
  );
}
