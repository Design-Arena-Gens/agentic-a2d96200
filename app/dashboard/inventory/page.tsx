import { inventoryModules } from '../../../lib/data';

const stockLevels = [
  { sku: 'InfiniteBolt-12', hsn: '7318', qty: '120', reorder: '250', location: 'Main Warehouse' },
  { sku: 'QuantumNut-08', hsn: '7318', qty: '460', reorder: '400', location: 'Plant 2' },
  { sku: 'FluxSealant-2L', hsn: '3906', qty: '90', reorder: '120', location: 'Main Warehouse' }
];

const manufacturingRuns = [
  {
    job: 'MFG-2407-012',
    product: 'QuantumNut-08',
    status: 'In progress',
    bom: 'BOM-QN-01',
    completion: '60%'
  },
  {
    job: 'MFG-2407-010',
    product: 'InfiniteBolt-12',
    status: 'Completed',
    bom: 'BOM-IB-02',
    completion: '100%'
  }
];

export default function InventoryPage() {
  return (
    <div className="space-y-6">
      <div className="card">
        <h1 className="text-2xl font-semibold text-slate-900">Inventory & Manufacturing</h1>
        <p className="mt-2 text-sm text-slate-600">
          Track SKUs, stock levels, manufacturing journals, and adjustments. Every purchase/sale voucher updates stock in real-time.
        </p>
      </div>

      <div className="card">
        <h2 className="text-lg font-semibold text-slate-900">Item master overview</h2>
        <div className="mt-4 overflow-hidden rounded-xl border border-slate-200">
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead className="bg-slate-100 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-4 py-3 text-left">SKU</th>
                <th className="px-4 py-3 text-left">HSN</th>
                <th className="px-4 py-3 text-right">Quantity</th>
                <th className="px-4 py-3 text-right">Reorder level</th>
                <th className="px-4 py-3 text-left">Location</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white text-slate-600">
              {stockLevels.map((item) => (
                <tr key={item.sku}>
                  <td className="px-4 py-3 font-medium text-slate-900">{item.sku}</td>
                  <td className="px-4 py-3">{item.hsn}</td>
                  <td className="px-4 py-3 text-right font-semibold text-slate-900">{item.qty}</td>
                  <td className="px-4 py-3 text-right">{item.reorder}</td>
                  <td className="px-4 py-3">{item.location}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {inventoryModules.map((module) => (
          <div key={module.title} className="card">
            <p className="text-sm font-semibold text-slate-900">{module.title}</p>
            <p className="mt-2 text-xs text-slate-500">{module.description}</p>
          </div>
        ))}
      </div>

      <div className="card">
        <h2 className="text-lg font-semibold text-slate-900">Manufacturing journal</h2>
        <p className="mt-2 text-sm text-slate-600">Convert raw materials to finished goods with automated cost allocations.</p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {manufacturingRuns.map((run) => (
            <div key={run.job} className="rounded-xl border border-slate-200 p-4">
              <p className="text-sm font-semibold text-slate-900">{run.job}</p>
              <p className="text-xs text-slate-500">Product: {run.product}</p>
              <p className="text-xs text-slate-500">BOM: {run.bom}</p>
              <p className="text-xs text-brand-600">Status: {run.status}</p>
              <p className="mt-2 text-xs text-slate-500">Completion: {run.completion}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <h2 className="text-lg font-semibold text-slate-900">Physical stock adjustment</h2>
        <p className="mt-2 text-sm text-slate-600">Schedule cycle counts and update discrepancies with approval workflows.</p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-dashed border-brand-200 p-6 text-center text-sm text-brand-600">
            Upload physical count CSV
          </div>
          <ul className="rounded-xl border border-slate-200 p-4 text-xs text-slate-500">
            <li>• Approval thresholds for variance &gt; ₹20,000</li>
            <li>• Audit log captures reviewer, timestamp, and justification</li>
            <li>• Automatic journal for gain/loss on inventory</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
