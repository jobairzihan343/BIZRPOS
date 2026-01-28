
import React, { useMemo, useState } from 'react';
import { 
  DollarSign, 
  ShoppingBag, 
  Users as UsersIcon, 
  TrendingUp,
  Clock,
  CheckCircle2,
  ChefHat,
  X,
  Download,
  Zap,
  Star
} from 'lucide-react';
import StatsCard from '../components/StatsCard';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Mon', revenue: 2400, orders: 40 },
  { name: 'Tue', revenue: 1398, orders: 30 },
  { name: 'Wed', revenue: 9800, orders: 120 },
  { name: 'Thu', revenue: 3908, orders: 50 },
  { name: 'Fri', revenue: 4800, orders: 65 },
  { name: 'Sat', revenue: 3800, orders: 55 },
  { name: 'Sun', revenue: 4300, orders: 60 },
];

const DashboardView: React.FC = () => {
  const [showRecap, setShowRecap] = useState(false);
  const [exporting, setExporting] = useState(false);
  const chartData = useMemo(() => data, []);

  const handleExport = () => {
    setExporting(true);
    setTimeout(() => {
      setExporting(false);
      window.print(); // Simple way to export a clean report
    }, 1500);
  };

  return (
    <div className="p-8 space-y-8 animate-in fade-in duration-500 h-full overflow-y-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 tracking-tight">Welcome back, Admin</h1>
          <p className="text-slate-500 mt-1 font-medium">Here's what's happening at Lumière today.</p>
        </div>
        <div className="flex gap-3">
          <button 
            disabled={exporting}
            onClick={handleExport}
            className="px-5 py-2.5 bg-white border border-slate-200 rounded-2xl text-slate-600 font-bold text-sm hover:bg-slate-50 transition-all flex items-center gap-2 disabled:opacity-50"
          >
            {exporting ? 'Exporting...' : <><Download className="w-4 h-4" /> Export Report</>}
          </button>
          <button 
            onClick={() => setShowRecap(true)}
            className="px-5 py-2.5 bg-indigo-600 text-white rounded-2xl font-bold text-sm hover:bg-indigo-700 shadow-lg shadow-indigo-100 transition-all active:scale-95 flex items-center gap-2"
          >
            <Zap className="w-4 h-4" /> Today's Recap
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard title="Daily Sales" value="$4,250.50" trend="12.5" isPositive={true} Icon={DollarSign} color="bg-indigo-500" />
        <StatsCard title="Total Orders" value="128" trend="8.2" isPositive={true} Icon={ShoppingBag} color="bg-amber-500" />
        <StatsCard title="Total Customers" value="1,042" trend="3.1" isPositive={false} Icon={UsersIcon} color="bg-emerald-500" />
        <StatsCard title="Avg. Ticket" value="$32.80" trend="2.4" isPositive={true} Icon={TrendingUp} color="bg-violet-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-12">
        <div className="lg:col-span-2 bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm flex flex-col">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-xl font-bold text-slate-800">Revenue Overview</h2>
            <div className="flex gap-2 bg-slate-50 p-1 rounded-xl">
               <button className="px-3 py-1 bg-white shadow-sm rounded-lg text-xs font-bold text-slate-700">Weekly</button>
               <button className="px-3 py-1 text-xs font-bold text-slate-400 hover:text-slate-600">Monthly</button>
            </div>
          </div>
          <div className="h-[300px] w-full mt-auto">
            <ResponsiveContainer width="100%" height="100%" key="dashboard-revenue-chart">
              <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.15}/><stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 600}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 600}} />
                <Tooltip cursor={{ stroke: '#e2e8f0', strokeWidth: 2 }} contentStyle={{borderRadius: '20px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)', padding: '12px'}} itemStyle={{ fontWeight: 700, fontSize: '14px' }} />
                <Area type="monotone" dataKey="revenue" stroke="#6366f1" strokeWidth={4} fillOpacity={1} fill="url(#colorRevenue)" animationDuration={1500} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm flex flex-col">
          <h2 className="text-xl font-bold text-slate-800 mb-8">Order Lifecycle</h2>
          <div className="space-y-8 flex-1">
            <div className="flex items-center gap-5">
              <div className="w-14 h-14 bg-amber-50 rounded-[1.25rem] flex items-center justify-center shrink-0"><ChefHat className="text-amber-600 w-7 h-7" /></div>
              <div className="flex-1">
                <div className="flex justify-between items-center mb-2"><span className="font-bold text-slate-700">In Kitchen</span><span className="text-slate-500 font-black text-sm">12 orders</span></div>
                <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden"><div className="bg-amber-500 h-full w-2/3 rounded-full"></div></div>
              </div>
            </div>
            <div className="flex items-center gap-5">
              <div className="w-14 h-14 bg-indigo-50 rounded-[1.25rem] flex items-center justify-center shrink-0"><Clock className="text-indigo-600 w-7 h-7" /></div>
              <div className="flex-1">
                <div className="flex justify-between items-center mb-2"><span className="font-bold text-slate-700">Ready to Serve</span><span className="text-slate-500 font-black text-sm">8 orders</span></div>
                <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden"><div className="bg-indigo-500 h-full w-1/3 rounded-full"></div></div>
              </div>
            </div>
            <div className="flex items-center gap-5">
              <div className="w-14 h-14 bg-emerald-50 rounded-[1.25rem] flex items-center justify-center shrink-0"><CheckCircle2 className="text-emerald-600 w-7 h-7" /></div>
              <div className="flex-1">
                <div className="flex justify-between items-center mb-2"><span className="font-bold text-slate-700">Completed</span><span className="text-slate-500 font-black text-sm">108 items</span></div>
                <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden"><div className="bg-emerald-500 h-full w-[85%] rounded-full"></div></div>
              </div>
            </div>
          </div>
          <button className="mt-8 w-full py-4 bg-slate-50 text-slate-600 font-black text-sm rounded-2xl hover:bg-slate-100 transition-all uppercase tracking-widest">Detailed Metrics</button>
        </div>
      </div>

      {/* Today's Recap Modal */}
      {showRecap && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-[3rem] w-full max-w-2xl overflow-hidden shadow-3xl animate-in zoom-in-95 duration-300">
             <div className="px-10 py-8 border-b border-slate-100 flex justify-between items-center bg-indigo-600 text-white">
                <div className="flex items-center gap-4">
                   <Zap className="w-8 h-8 fill-white/20" />
                   <div><h3 className="text-2xl font-black">Performance Pulse</h3><p className="text-indigo-100 text-xs font-bold uppercase tracking-widest">Shift Recap • Today</p></div>
                </div>
                <button onClick={() => setShowRecap(false)} className="p-3 bg-white/10 hover:bg-white/20 rounded-2xl transition-all"><X className="w-6 h-6" /></button>
             </div>
             <div className="p-10 grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-slate-50 p-6 rounded-[2rem] border border-slate-100 flex items-center gap-6">
                   <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm text-indigo-600"><Star className="w-7 h-7 fill-indigo-50" /></div>
                   <div><p className="text-slate-400 text-[10px] font-black uppercase tracking-widest">Bestseller</p><p className="text-lg font-black text-slate-800">Wagyu Burger</p></div>
                </div>
                <div className="bg-slate-50 p-6 rounded-[2rem] border border-slate-100 flex items-center gap-6">
                   <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm text-emerald-600"><UsersIcon className="w-7 h-7 fill-emerald-50" /></div>
                   <div><p className="text-slate-400 text-[10px] font-black uppercase tracking-widest">Peak Guests</p><p className="text-lg font-black text-slate-800">24 Customers</p></div>
                </div>
                <div className="bg-slate-50 p-6 rounded-[2rem] border border-slate-100 flex items-center gap-6">
                   <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm text-amber-600"><Clock className="w-7 h-7 fill-amber-50" /></div>
                   <div><p className="text-slate-400 text-[10px] font-black uppercase tracking-widest">Avg Wait Time</p><p className="text-lg font-black text-slate-800">14.2 Minutes</p></div>
                </div>
                <div className="bg-slate-50 p-6 rounded-[2rem] border border-slate-100 flex items-center gap-6">
                   <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm text-rose-600"><ShoppingBag className="w-7 h-7 fill-rose-50" /></div>
                   <div><p className="text-slate-400 text-[10px] font-black uppercase tracking-widest">Voided Orders</p><p className="text-lg font-black text-slate-800">0 Items</p></div>
                </div>
             </div>
             <div className="p-10 pt-0">
                <button onClick={() => setShowRecap(false)} className="w-full py-5 bg-slate-900 text-white rounded-[1.5rem] font-black uppercase tracking-[0.2em] text-xs">Dismiss Briefing</button>
             </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DashboardView;
