
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import DashboardView from './views/DashboardView';
import POSView from './views/POSView';
import TableView from './views/TableView';
import MenuManagementView from './views/MenuManagementView';
import SettingsView from './views/SettingsView';
import OrderHistoryView from './views/OrderHistoryView';
import CustomersView from './views/CustomersView';
import { useStore } from './store';
import { View } from './types';
import { Bell, Search } from 'lucide-react';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<View>('DASHBOARD'); 
  const [posTableId, setPosTableId] = useState<string | null>(null);
  const store = useStore();

  const handleNavigate = (view: View, tableId?: string) => {
    setActiveView(view);
    if (tableId) {
      setPosTableId(tableId);
    } else if (view !== 'POS') {
      // Clear pre-selection if navigating away from POS (optional, but cleaner)
      // setPosTableId(null); 
    }
  };

  const renderView = () => {
    switch (activeView) {
      case 'DASHBOARD':
        return <DashboardView />;
      case 'POS':
        return (
          <POSView 
            dishes={store.dishes} 
            tables={store.tables} 
            createOrder={store.createOrder}
            orders={store.orders}
            initialTableId={posTableId || undefined}
            onClearPreselectedTable={() => setPosTableId(null)}
          />
        );
      case 'ORDERS':
        return (
          <OrderHistoryView 
            orders={store.orders} 
            updateOrderStatus={store.updateOrderStatus} 
            finalizePayment={store.finalizePayment}
          />
        );
      case 'TABLES':
        return (
          <TableView 
            tables={store.tables} 
            reservations={store.reservations}
            updateTableStatus={store.updateTableStatus}
            addReservation={store.addReservation}
            onNavigate={handleNavigate}
          />
        );
      case 'MENU':
        return (
          <MenuManagementView 
            dishes={store.dishes} 
            updateDish={store.updateDish} 
            deleteDish={store.deleteDish} 
            addDish={store.addDish} 
          />
        );
      case 'CUSTOMERS':
        return <CustomersView customers={store.customers} />;
      case 'SETTINGS':
        return <SettingsView />;
      default:
        return (
          <div className="h-full flex items-center justify-center text-slate-400 font-medium italic">
            {activeView} module is under development.
          </div>
        );
    }
  };

  return (
    <div className="flex h-screen w-full bg-slate-50 overflow-hidden text-slate-900">
      <Sidebar activeView={activeView} onNavigate={(view) => handleNavigate(view)} />
      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-20 bg-white border-b border-slate-100 flex items-center justify-between px-8 shrink-0 z-20">
          <div className="flex items-center gap-4 text-slate-400 md:hidden">
             <span className="font-bold text-xl text-[#29a19c] tracking-tight">Tasty Station</span>
          </div>
          <div className="hidden md:flex items-center gap-3 bg-slate-50 px-5 py-2.5 rounded-2xl border border-slate-100 w-full max-w-lg">
            <Search className="w-5 h-5 text-slate-400" />
            <input type="text" placeholder="Search orders, dishes..." className="bg-transparent border-none outline-none text-sm w-full font-medium" />
          </div>
          <div className="flex items-center gap-6">
            <button className="relative w-10 h-10 flex items-center justify-center text-slate-400 hover:text-slate-600 transition-colors bg-slate-50 rounded-full border border-slate-100">
              <Bell className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#29a19c] flex items-center justify-center text-white font-bold overflow-hidden border-2 border-white shadow-md">
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Ibrahim" alt="Avatar" className="w-full h-full object-cover" />
              </div>
              <div className="hidden sm:block text-left">
                <p className="text-sm font-bold text-slate-800">Ibrahim Kadri</p>
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest leading-none">Admin</p>
              </div>
            </div>
          </div>
        </header>
        <div className="flex-1 overflow-hidden bg-slate-50/50">
          {renderView()}
        </div>
      </main>
    </div>
  );
};

export default App;
