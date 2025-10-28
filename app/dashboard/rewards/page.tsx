import { rewardMilestones } from '../../../lib/data';

const scoreHistory = [
  { month: 'April', score: 782, coins: 120 },
  { month: 'May', score: 796, coins: 160 },
  { month: 'June', score: 810, coins: 210 }
];

const perks = [
  { title: 'Subscription discount', detail: 'Redeem 200 coins for ₹2,000 off next month.' },
  { title: 'Partner marketplace', detail: 'Use coins to unlock CA consultations and insurance perks.' },
  { title: 'Priority escalation', detail: 'High PaySure score grants faster legal partner engagement.' }
];

export default function RewardsPage() {
  return (
    <div className="space-y-6">
      <div className="card">
        <h1 className="text-2xl font-semibold text-slate-900">PaySure Score & Rewards</h1>
        <p className="mt-2 text-sm text-slate-600">
          Track reliability, earn coins for timely payments, and unlock benefits that boost trust across your trade network.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card">
          <h2 className="text-lg font-semibold text-slate-900">Score timeline</h2>
          <ul className="mt-4 space-y-3 text-sm text-slate-600">
            {scoreHistory.map((entry) => (
              <li key={entry.month} className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4">
                <div>
                  <p className="font-semibold text-slate-900">{entry.month}</p>
                  <p className="text-xs text-slate-500">Coins earned: {entry.coins}</p>
                </div>
                <p className="text-sm font-semibold text-brand-600">Score {entry.score}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="card">
          <h2 className="text-lg font-semibold text-slate-900">Milestones</h2>
          <ul className="mt-4 space-y-2 text-sm text-slate-600">
            {rewardMilestones.map((milestone) => (
              <li key={milestone} className="flex gap-3">
                <span className="text-brand-600">★</span>
                {milestone}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="card">
        <h2 className="text-lg font-semibold text-slate-900">Perks & benefits</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3 text-sm text-slate-600">
          {perks.map((perk) => (
            <div key={perk.title} className="rounded-xl border border-slate-200 bg-white p-4">
              <p className="font-semibold text-slate-900">{perk.title}</p>
              <p className="mt-2 text-xs text-slate-500">{perk.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
