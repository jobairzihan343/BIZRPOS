
import React from 'react';
import { View } from '../types';
import { 
  LayoutDashboard, 
  UtensilsCrossed, 
  Table2, 
  BookOpen, 
  Users, 
  Settings,
  HelpCircle,
  LogOut,
  ClipboardList
} from 'lucide-react';

interface SidebarProps {
  activeView: View;
  onNavigate: (view: View) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeView, onNavigate }) => {
  const menuItems = [
    { id: 'DASHBOARD' as View, icon: LayoutDashboard, label: 'Dashboard' },
    { id: 'POS' as View, icon: UtensilsCrossed, label: 'Order Line' },
    { id: 'ORDERS' as View, icon: ClipboardList, label: 'Order Summary' },
    { id: 'TABLES' as View, icon: Table2, label: 'Manage Table' },
    { id: 'MENU' as View, icon: BookOpen, label: 'Manage Dishes' },
    { id: 'CUSTOMERS' as View, icon: Users, label: 'Customers' },
  ];

  const bottomItems = [
    { id: 'SETTINGS' as View, icon: Settings, label: 'Settings' },
  ];

  return (
    <div className="h-full w-24 md:w-64 bg-white border-r border-slate-100 flex flex-col items-center md:items-start py-8 px-4 transition-all duration-300">
      <div className="mb-12 flex items-center gap-2 px-2">
        <div className="w-10 h-10 bg-[#29a19c] rounded-xl flex items-center justify-center shadow-lg shadow-teal-100 cursor-pointer" onClick={() => onNavigate('DASHBOARD')}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2L2 12H12V2Z" fill="white"/><path d="M12 22L22 12H12V22Z" fill="white" fillOpacity="0.5"/><path d="M22 12L12 2V12H22Z" fill="white" fillOpacity="0.8"/><path d="M2 12L12 22V12H2Z" fill="white" fillOpacity="0.3"/>
          </svg>
        </div>
        <div className="hidden md:block leading-tight">
          <span className="font-bold text-lg text-slate-800 block">Tasty</span>
          <span className="font-medium text-slate-400 block -mt-1">Station</span>
        </div>
      </div>

      <nav className="flex-1 w-full space-y-1">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`w-full flex items-center gap-4 p-3.5 rounded-xl transition-all duration-200 group ${activeView === item.id ? 'bg-[#effefc] text-[#29a19c] shadow-sm font-semibold' : 'text-slate-400 hover:bg-slate-50 hover:text-slate-600'}`}
          >
            <item.icon className={`w-5 h-5 ${activeView === item.id ? 'text-[#29a19c]' : 'text-slate-400 group-hover:text-slate-600'}`} />
            <span className="hidden md:block text-sm">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="w-full pt-8 mt-8 border-t border-slate-50 space-y-1">
        {bottomItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`w-full flex items-center gap-4 p-3.5 rounded-xl transition-all duration-200 group ${activeView === item.id ? 'bg-slate-50 text-slate-900 shadow-sm font-semibold' : 'text-slate-400 hover:bg-slate-50 hover:text-slate-600'}`}
          >
            <item.icon className="w-5 h-5" />
            <span className="hidden md:block text-sm font-medium">{item.label}</span>
          </button>
        ))}
        <button className="w-full flex items-center gap-4 p-3.5 rounded-xl text-slate-400 hover:bg-red-50 hover:text-red-500 transition-all duration-200">
          <LogOut className="w-5 h-5" />
          <span className="hidden md:block text-sm font-medium">Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
