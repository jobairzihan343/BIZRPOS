
import React, { useState } from 'react';
import { Customer } from '../types';
import { 
  User, 
  Search, 
  Phone, 
  MapPin, 
  ShoppingBag, 
  DollarSign, 
  Calendar, 
  ChevronRight,
  Filter,
  MoreVertical,
  Star
} from 'lucide-react';

interface CustomersViewProps {
  customers: Customer[];
}

const CustomersView: React.FC<CustomersViewProps> = ({ customers }) => {
  const [search, setSearch] = useState('');

  const filteredCustomers = customers.filter(c => 
    c.name.toLowerCase().includes(search.toLowerCase()) || 
    c.phone.includes(search)
  ).sort((a, b) => b.lastOrderDate.getTime() - a.lastOrderDate.getTime());

  return (
    <div className="p-8 h-full overflow-y-auto space-y-8 animate-in fade-in duration-500 bg-slate-50/30 pb-32">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-slate-800 tracking-tighter">Guest Database</h1>
          <p className="text-slate-500 mt-1 font-medium">Manage loyalty, order history, and contact details for your frequent diners.</p>
        </div>
        <div className="flex gap-4">
           <div className="px-6 py-3 bg-white border border-slate-100 rounded-2xl flex items-center gap-3 shadow-sm">
             <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
             <span className="text-xs font-black uppercase text-slate-500 tracking-widest">Total Registered: {customers.length}</span>
           </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-[2.5rem] border border-slate-100 shadow-sm flex flex-col md:flex-row gap-4 items-center">
        <div className="relative flex-1">
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 w-5 h-5" />
          <input 
            type="text" 
            placeholder="Search by name or phone number..."
            className="w-full pl-14 pr-6 py-4 bg-slate-50 border-none rounded-[1.5rem] focus:outline-none focus:ring-4 focus:ring-indigo-50 transition-all font-bold text-slate-700"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <button className="px-8 py-4 bg-white border border-slate-100 rounded-2xl text-slate-400 font-bold text-sm hover:bg-slate-50 transition-all flex items-center gap-2">
           <Filter className="w-4 h-4" /> Filter
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredCustomers.length === 0 ? (
          <div className="col-span-full h-96 flex flex-col items-center justify-center bg-white rounded-[3rem] border border-dashed border-slate-200">
             <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-6">
                <User className="w-10 h-10 text-slate-200" />
             </div>
             <p className="text-slate-400 font-bold uppercase text-xs tracking-[0.2em]">No customers found in records</p>
             <p className="text-slate-300 text-[10px] mt-2 font-medium">Customer data is auto-captured during Delivery orders.</p>
          </div>
        ) : (
          filteredCustomers.map(customer => (
            <div key={customer.id} className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-500 group relative overflow-hidden">
               <div className="absolute top-0 right-0 p-8 opacity-[0.03] pointer-events-none group-hover:scale-110 transition-transform duration-1000">
                  <User className="w-32 h-32" />
               </div>
               
               <div className="flex items-start justify-between mb-8 relative z-10">
                  <div className="flex items-center gap-4">
                     <div className="w-16 h-16 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 border border-indigo-100/50 shadow-sm">
                        <span className="text-xl font-black">{customer.name.charAt(0)}</span>
                     </div>
                     <div>
                        <h3 className="text-xl font-black text-slate-800 tracking-tight">{customer.name}</h3>
                        <p className="text-indigo-500 text-[10px] font-black uppercase tracking-widest flex items-center gap-1.5 mt-1">
                           <Star className="w-3 h-3 fill-indigo-500" /> Platinum Member
                        </p>
                     </div>
                  </div>
                  <button className="p-2 text-slate-300 hover:text-slate-600 transition-colors"><MoreVertical className="w-5 h-5" /></button>
               </div>

               <div className="space-y-4 mb-8 relative z-10">
                  <div className="flex items-center gap-4 bg-slate-50/50 p-3 rounded-2xl border border-white">
                     <div className="w-8 h-8 bg-white rounded-xl flex items-center justify-center text-slate-400 shadow-sm"><Phone className="w-4 h-4" /></div>
                     <span className="text-sm font-bold text-slate-600">{customer.phone}</span>
                  </div>
                  {customer.address && (
                    <div className="flex items-center gap-4 bg-slate-50/50 p-3 rounded-2xl border border-white">
                       <div className="w-8 h-8 bg-white rounded-xl flex items-center justify-center text-slate-400 shadow-sm"><MapPin className="w-4 h-4" /></div>
                       <span className="text-xs font-bold text-slate-500 line-clamp-1 flex-1">{customer.address}</span>
                    </div>
                  )}
               </div>

               <div className="grid grid-cols-2 gap-4 pt-8 border-t border-slate-50 relative z-10">
                  <div>
                     <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest block mb-1">Total Spent</span>
                     <div className="flex items-center gap-1.5">
                        <DollarSign className="w-3.5 h-3.5 text-indigo-600" />
                        <span className="text-lg font-black text-slate-800 tracking-tighter">${customer.totalSpent.toFixed(2)}</span>
                     </div>
                  </div>
                  <div>
                     <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest block mb-1">Orders</span>
                     <div className="flex items-center gap-1.5">
                        <ShoppingBag className="w-3.5 h-3.5 text-emerald-600" />
                        <span className="text-lg font-black text-slate-800 tracking-tighter">{customer.totalOrders} Meals</span>
                     </div>
                  </div>
               </div>

               <div className="mt-8 pt-6 border-t border-slate-50 flex items-center justify-between relative z-10">
                  <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400">
                     <Calendar className="w-3.5 h-3.5" />
                     Last Seen: {customer.lastOrderDate.toLocaleDateString()}
                  </div>
                  <button className="text-[10px] font-black uppercase tracking-widest text-indigo-600 flex items-center gap-1 hover:gap-3 transition-all">
                     Profile <ChevronRight className="w-3 h-3" />
                  </button>
               </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default CustomersView;
