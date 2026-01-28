
import React from 'react';
import { 
  Building2, 
  CreditCard, 
  Clock, 
  Globe, 
  ChevronRight,
  Save,
  Tag,
  Map,
  BarChart3
} from 'lucide-react';

const SettingsView: React.FC = () => {
  const sections = [
    { 
      id: 'general', 
      title: 'Restaurant Profile', 
      desc: 'Update your restaurant name, branding, and contact info.', 
      icon: Building2, 
      color: 'bg-indigo-50 text-indigo-600' 
    },
    { 
      id: 'ops', 
      title: 'Operating Hours', 
      desc: 'Set shifts, holiday hours, and seasonal timings.', 
      icon: Clock, 
      color: 'bg-amber-50 text-amber-600' 
    },
    { 
      id: 'payment', 
      title: 'Billing & Payments', 
      desc: 'Configure tax rates, service charges, and terminal keys.', 
      icon: CreditCard, 
      color: 'bg-emerald-50 text-emerald-600' 
    },
    { 
      id: 'classification', 
      title: 'Classification', 
      desc: 'Manage dish categories, meal types, and business classifications.', 
      icon: Tag, 
      color: 'bg-rose-50 text-rose-600' 
    },
    { 
      id: 'position', 
      title: 'Table Position', 
      desc: 'Configure visual coordinates and floor layouts for dining areas.', 
      icon: Map, 
      color: 'bg-blue-50 text-blue-600' 
    },
    { 
      id: 'monthly-sell', 
      title: 'Monthly Sell Options', 
      desc: 'Set sales targets, recurring reports, and monthly budget limits.', 
      icon: BarChart3, 
      color: 'bg-purple-50 text-purple-600' 
    }
  ];

  return (
    <div className="p-10 space-y-10 animate-in fade-in duration-500 h-full overflow-y-auto pb-32">
      <div className="flex justify-between items-end border-b border-slate-100 pb-10">
        <div>
          <h1 className="text-4xl font-black text-slate-800 tracking-tighter">System Configuration</h1>
          <p className="text-slate-500 mt-2 font-medium">Fine-tune your Lumière POS experience and operational parameters.</p>
        </div>
        <button className="flex items-center gap-3 px-8 py-4 bg-slate-900 text-white rounded-[1.5rem] font-bold shadow-2xl hover:bg-black transition-all active:scale-95">
          <Save className="w-5 h-5" />
          Apply Changes
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {sections.map((section) => (
          <button 
            key={section.id} 
            className="group bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl hover:border-indigo-100 transition-all text-left flex flex-col items-start relative overflow-hidden"
          >
            <div className={`w-14 h-14 ${section.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 shadow-sm`}>
               <section.icon className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-black text-slate-800 tracking-tight mb-2">{section.title}</h3>
            <p className="text-slate-400 text-sm font-medium leading-relaxed mb-6">{section.desc}</p>
            <div className="mt-auto flex items-center gap-2 text-indigo-600 font-black text-[10px] uppercase tracking-widest group-hover:gap-4 transition-all">
               Configure Section <ChevronRight className="w-4 h-4" />
            </div>
          </button>
        ))}
      </div>

      <div className="bg-white rounded-[3rem] border border-slate-100 p-10 mt-12">
        <div className="flex items-center gap-4 mb-8">
           <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400"><Globe className="w-6 h-6" /></div>
           <div><h4 className="text-xl font-black text-slate-800">Localization</h4><p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Region & Currency Settings</p></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-2">Primary Currency</label>
            <select className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl text-sm font-bold outline-none appearance-none">
               <option>USD ($)</option>
               <option>EUR (€)</option>
               <option>GBP (£)</option>
               <option>BDT (৳)</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-2">Terminal Language</label>
            <select className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl text-sm font-bold outline-none appearance-none">
               <option>English (US)</option>
               <option>Bengali</option>
               <option>Spanish</option>
               <option>French</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsView;
