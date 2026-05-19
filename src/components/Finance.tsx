import React from 'react';
import { 
  Wallet, 
  TrendingUp, 
  ArrowUpRight, 
  ArrowDownRight,
  DollarSign,
  CreditCard,
  BarChart3
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

export default function Finance() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div>
        <h1 className="text-3xl font-black tracking-tight text-white uppercase italic">Financial Ledger</h1>
        <p className="text-zinc-500 text-sm mt-1">Cashflow, revenue targets, and transaction auditing.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Net Revenue', value: '$84,200', change: '+12.5%', trending: 'up' },
          { label: 'Outstanding', value: '$12,400', change: '-2.4%', trending: 'down' },
          { label: 'Ops Costs', value: '$31,800', change: '+0.8%', trending: 'up' },
          { label: 'EBITDA', value: '$39,000', change: '+18.2%', trending: 'up' },
        ].map((stat, i) => (
          <div key={i} className="p-6 bg-[#111113] border border-[#27272a] rounded-2xl space-y-2">
            <p className="text-[10px] font-black text-zinc-600 uppercase tracking-widest">{stat.label}</p>
            <div className="flex items-end justify-between">
              <p className="text-2xl font-black text-white">{stat.value}</p>
              <div className={cn("flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded", stat.trending === 'up' ? "bg-emerald-500/10 text-emerald-500" : "bg-rose-500/10 text-rose-500")}>
                {stat.trending === 'up' ? <ArrowUpRight size={10} /> : <ArrowDownRight size={10} />}
                {stat.change}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-zinc-900/30 border border-[#27272a] rounded-2xl p-8">
           <h3 className="font-bold text-white uppercase tracking-widest text-xs mb-6">Recent Transactions</h3>
           <div className="space-y-4">
             {[1, 2, 3].map(i => (
               <div key={i} className="flex items-center justify-between py-3 border-b border-[#27272a] last:border-0">
                 <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-zinc-800 rounded-lg flex items-center justify-center text-zinc-500">
                      <CreditCard size={18} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white uppercase tracking-tight">Rental Pymt #992{i}</p>
                      <p className="text-[10px] text-zinc-600 font-medium">May 18, 2024 • VISA ending 4421</p>
                    </div>
                 </div>
                 <div className="text-right">
                   <p className="text-sm font-black text-white">+$450.00</p>
                   <p className="text-[8px] font-black text-emerald-500 uppercase tracking-widest">Cleared</p>
                 </div>
               </div>
             ))}
           </div>
        </div>

        <div className="bg-zinc-900/30 border border-[#27272a] rounded-2xl p-8 flex flex-col items-center justify-center text-center space-y-4">
           <div className="w-16 h-16 bg-blue-600/10 rounded-full flex items-center justify-center text-blue-500">
             <BarChart3 size={32} />
           </div>
           <div>
             <h3 className="font-black text-white uppercase tracking-widest text-sm">Automated Reconciliation</h3>
             <p className="text-[10px] text-zinc-500 mt-2 max-w-[280px] mx-auto leading-relaxed italic">System is currently syncing with regional bank API. Please check back for real-time visualization.</p>
           </div>
        </div>
      </div>
    </div>
  );
}
