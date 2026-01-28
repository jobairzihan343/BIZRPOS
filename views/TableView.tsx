
import React, { useState, useEffect } from 'react';
import { Table, TableStatus, TableShape, TableArea, Reservation, View } from '../types';
import { 
  Users, 
  Search, 
  Clock, 
  Plus,
  SlidersHorizontal,
  Table as TableIcon,
  X,
  User,
  Trash2,
  Calendar,
  AlertTriangle
} from 'lucide-react';

interface TableViewProps {
  tables: Table[];
  reservations: Reservation[];
  updateTableStatus?: (id: string, status: TableStatus) => void;
  deleteTable?: (id: string) => void;
  addReservation: (res: Omit<Reservation, 'id'>) => void;
  onNavigate: (view: View, tableId?: string) => void;
}

const ChairIcon: React.FC<{ isOccupied: boolean, className?: string }> = ({ isOccupied, className }) => (
  <svg viewBox="0 0 24 24" fill={isOccupied ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`w-6 h-6 ${className}`}>
    <path d="M7 18v3" /><path d="M17 18v3" /><path d="M5 13v-4a7 7 0 0 1 14 0v4" /><path d="M5 13h14" /><path d="M15 13v-5" /><path d="M9 13v-5" /><rect width="16" height="6" x="4" y="12" rx="2" />
  </svg>
);

const TableView: React.FC<TableViewProps> = ({ tables, reservations, updateTableStatus, deleteTable, addReservation, onNavigate }) => {
  const [activeArea, setActiveArea] = useState<TableArea>(TableArea.MAIN);
  const [selectedTableId, setSelectedTableId] = useState<string | null>(null);
  const [showResModal, setShowResModal] = useState(false);
  const [showConfirmDelete, setShowConfirmDelete] = useState(false);
  const [now, setNow] = useState(new Date());

  const [newRes, setNewRes] = useState({
    customerName: '',
    phone: '',
    people: 2,
    time: '7:00 PM',
    tableId: '5'
  });

  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(interval);
  }, []);

  const handleAddReservation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRes.customerName) return;
    addReservation({
      customerName: newRes.customerName,
      phone: newRes.phone,
      people: newRes.people,
      time: newRes.time,
      tableId: newRes.tableId,
      status: 'Unpaid',
      category: 'Dinner'
    });
    setShowResModal(false);
    setNewRes({ customerName: '', phone: '', people: 2, time: '7:00 PM', tableId: '5' });
  };

  const handleDelete = () => {
    if (selectedTableId && deleteTable) {
      deleteTable(selectedTableId);
      setSelectedTableId(null);
      setShowConfirmDelete(false);
    }
  };

  const getStatusConfig = (status: TableStatus) => {
    switch (status) {
      case TableStatus.AVAILABLE: 
        return { 
          bg: 'bg-[#ccfbf1]', text: 'text-[#0d9488]', border: 'border-[#99f6e4]',
          label: 'Available', dot: 'bg-[#0d9488]'
        };
      case TableStatus.ON_DINE: 
        return { 
          bg: 'bg-[#ffedd5]', text: 'text-[#9a3412]', border: 'border-[#fed7aa]',
          label: 'Occupied', dot: 'bg-[#9a3412]'
        };
      case TableStatus.RESERVED: 
        return { 
          bg: 'bg-[#e0f2fe]', text: 'text-[#0369a1]', border: 'border-[#bae6fd]',
          label: 'Reserved', dot: 'bg-[#0369a1]'
        };
      case TableStatus.BILL_REQUESTED: 
        return { 
          bg: 'bg-[#f3e8ff]', text: 'text-[#7e22ce]', border: 'border-[#e9d5ff]',
          label: 'Payment', dot: 'bg-[#7e22ce]', pulse: true
        };
      case TableStatus.CLEANING: 
        return { 
          bg: 'bg-[#f1f5f9]', text: 'text-[#475569]', border: 'border-[#e2e8f0]',
          label: 'Cleaning', dot: 'bg-[#475569]'
        };
      default: 
        return { bg: 'bg-white', text: 'text-slate-500', border: 'border-slate-100', dot: 'bg-slate-300', label: status };
    }
  };

  const TableCard: React.FC<{ table: Table }> = ({ table }) => {
    const config = getStatusConfig(table.status);
    const isActive = selectedTableId === table.id;
    const isOccupied = table.status === TableStatus.ON_DINE || table.status === TableStatus.BILL_REQUESTED;

    const renderChairs = () => {
      const chairs = [];
      const totalSeats = table.seats;
      let topCount = 0, bottomCount = 0, leftCount = 0, rightCount = 0;
      
      if (table.shape === TableShape.RECTANGLE) {
        topCount = Math.ceil(totalSeats / 2.5);
        bottomCount = topCount;
        leftCount = 1;
        rightCount = 1;
      } else {
        topCount = 1;
        bottomCount = 1;
        leftCount = Math.floor((totalSeats - 2) / 2);
        rightCount = Math.ceil((totalSeats - 2) / 2);
      }

      const createChairSet = (count: number, side: 'T' | 'B' | 'L' | 'R') => {
        return Array.from({ length: count }).map((_, i) => {
          let pos = "";
          const offset = count > 1 ? `${((i + 1) * 100) / (count + 1)}%` : "50%";
          switch (side) {
            case 'T': pos = `top-0 left-[${offset}] -translate-y-8 -translate-x-1/2`; break;
            case 'B': pos = `bottom-0 left-[${offset}] translate-y-8 -translate-x-1/2 rotate-180`; break;
            case 'L': pos = `left-0 top-[${offset}] -translate-x-8 -translate-y-1/2 -rotate-90`; break;
            case 'R': pos = `right-0 top-[${offset}] translate-x-8 -translate-y-1/2 rotate-90`; break;
          }
          return <ChairIcon key={`${side}-${i}`} isOccupied={isOccupied} className={`absolute ${pos} ${config.text} transition-all duration-500`} />;
        });
      };

      return [
        ...createChairSet(topCount, 'T'),
        ...createChairSet(bottomCount, 'B'),
        ...createChairSet(leftCount, 'L'),
        ...createChairSet(rightCount, 'R')
      ];
    };

    return (
      <div className={`relative cursor-pointer transition-all duration-500 ${isActive ? 'scale-110 z-20' : 'hover:scale-105 z-10'}`} onClick={() => setSelectedTableId(table.id)}>
        {renderChairs()}
        <div className={`relative flex flex-col items-center justify-center transition-all duration-300 border-2 shadow-sm ${config.bg} ${config.border} ${isActive ? 'ring-8 ring-indigo-50 border-indigo-200' : ''} ${table.shape === TableShape.RECTANGLE ? 'w-56 h-32 rounded-[2.5rem]' : 'w-36 h-36 rounded-[2.5rem]'}`}>
          <h3 className={`text-lg font-bold ${config.text} tracking-tight`}>{table.name}</h3>
          <div className={`flex items-center gap-1.5 mt-1.5 font-medium ${config.text} opacity-80`}>
            <Users className="w-4 h-4" />
            <span className="text-base font-bold">{table.seats}</span>
          </div>
          {table.startTime && (
            <div className={`absolute -bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-1 text-[10px] font-black uppercase tracking-widest ${config.text}`}>
              <Clock className="w-3 h-3" />
              {Math.floor((now.getTime() - new Date(table.startTime).getTime()) / 60000)}m
            </div>
          )}
        </div>
      </div>
    );
  };

  const selectedTable = tables.find(t => t.id === selectedTableId);
  const filteredTables = tables.filter(t => t.area === activeArea);

  return (
    <div className="h-full flex flex-col md:flex-row bg-[#F8FAFB] overflow-hidden">
      <div className="w-full md:w-[360px] border-r border-slate-100 flex flex-col h-full bg-white z-10">
        <div className="p-8">
          <div className="flex justify-between items-center mb-8">
             <h2 className="text-2xl font-black text-slate-800 tracking-tight">Reservations</h2>
             <SlidersHorizontal className="w-5 h-5 text-slate-400 cursor-pointer" />
          </div>
          <div className="relative mb-8">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input type="text" placeholder="Quick search..." className="w-full pl-12 pr-4 py-4 bg-slate-50 border-none rounded-2xl text-sm outline-none font-medium" />
          </div>
          <div className="space-y-4 overflow-y-auto max-h-[calc(100vh-320px)] pr-2">
            {reservations.map(res => (
              <div key={res.id} className="p-5 rounded-[2rem] border border-slate-50 bg-white hover:shadow-xl transition-all cursor-pointer group flex items-center gap-4">
                <div className={`w-12 h-12 rounded-2xl flex flex-col items-center justify-center shrink-0 ${res.time === 'On Dine' ? 'bg-orange-50 text-orange-600' : 'bg-indigo-50 text-indigo-600'}`}>
                   <span className="text-[10px] font-black uppercase tracking-tighter leading-none">{res.time.split(' ')[1] || 'NOW'}</span>
                   <span className="text-sm font-black tracking-tighter">{res.time.split(' ')[0]}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-slate-800 text-sm truncate group-hover:text-indigo-600">{res.customerName}</h4>
                  <div className="flex items-center gap-3 text-slate-400 text-[11px] font-bold mt-0.5">
                    <span className="flex items-center gap-1"><Users className="w-3 h-3"/> {res.people}</span>
                    <span className="flex items-center gap-1"><TableIcon className="w-3 h-3"/> #{res.tableId}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-auto p-8 bg-slate-50/30">
          <button onClick={() => setShowResModal(true)} className="w-full py-5 bg-indigo-600 text-white rounded-[1.5rem] font-bold flex items-center justify-center gap-3 shadow-2xl hover:bg-indigo-700 active:scale-[0.98]">
            <Plus className="w-6 h-6" />
            Add Reservation
          </button>
        </div>
      </div>

      <div className="flex-1 flex flex-col p-10 overflow-hidden relative">
        <header className="flex flex-col lg:flex-row justify-between lg:items-center gap-6 mb-16">
          <div>
            <h2 className="text-3xl font-black text-slate-800 tracking-tight">Floor Overview</h2>
            <p className="text-sm text-slate-500 font-medium mt-1">Real-time table status and seating control</p>
          </div>
          <div className="flex gap-2 p-1.5 bg-white rounded-3xl shadow-sm border border-slate-100 self-start">
            {Object.values(TableArea).map(area => (
              <button key={area} onClick={() => setActiveArea(area)} className={`py-3 px-8 rounded-2xl text-xs font-black uppercase tracking-widest transition-all ${activeArea === area ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-100' : 'text-slate-400 hover:text-slate-600'}`}>
                {area}
              </button>
            ))}
          </div>
        </header>

        <div className="flex-1 overflow-auto flex items-center justify-center p-12 scrollbar-hide">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-40 gap-y-40">
            {filteredTables.map(table => (
              <TableCard key={table.id} table={table} />
            ))}
          </div>
        </div>

        {selectedTable && (
          <div className="absolute right-10 bottom-10 w-[400px] bg-white rounded-[3rem] shadow-3xl border border-slate-100 p-10 animate-in slide-in-from-right-12 duration-500 z-50">
            <div className="flex justify-between items-start mb-8">
              <div>
                <h3 className="text-2xl font-black text-slate-800 tracking-tight">{selectedTable.name}</h3>
                <div className={`mt-2 px-3 py-1 inline-block rounded-full text-[10px] font-black uppercase ${getStatusConfig(selectedTable.status).bg} ${getStatusConfig(selectedTable.status).text}`}>
                  {getStatusConfig(selectedTable.status).label}
                </div>
              </div>
              <button onClick={() => setSelectedTableId(null)} className="p-2 hover:bg-slate-50 rounded-xl transition-all">
                <X className="w-8 h-8 text-slate-400" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-8">
               <div className="bg-slate-50 p-5 rounded-3xl flex items-center gap-3">
                  <Users className="w-5 h-5 text-slate-400"/>
                  <div><span className="block text-[10px] font-black text-slate-400 uppercase tracking-widest">Seats</span><span className="text-xl font-black text-slate-800">{selectedTable.seats}</span></div>
               </div>
               <div className="bg-slate-50 p-5 rounded-3xl flex items-center gap-3">
                  <User className="w-5 h-5 text-slate-400"/>
                  <div><span className="block text-[10px] font-black text-slate-400 uppercase tracking-widest">Waiter</span><span className="text-base font-black text-slate-800 truncate">{selectedTable.waiterName || '--'}</span></div>
               </div>
            </div>

            <div className="space-y-3 mb-8">
              <div className="flex gap-3">
                <button onClick={() => updateTableStatus?.(selectedTable.id, TableStatus.ON_DINE)} className="flex-1 py-5 bg-orange-50 text-orange-700 rounded-[1.5rem] font-black uppercase tracking-widest text-xs">Serve</button>
                <button onClick={() => updateTableStatus?.(selectedTable.id, TableStatus.BILL_REQUESTED)} className="flex-1 py-5 bg-purple-50 text-purple-700 rounded-[1.5rem] font-black uppercase tracking-widest text-xs">Bill</button>
              </div>
              <div className="flex gap-3">
                <button onClick={() => updateTableStatus?.(selectedTable.id, TableStatus.AVAILABLE)} className="flex-1 py-5 bg-emerald-50 text-emerald-700 rounded-[1.5rem] font-black uppercase tracking-widest text-xs">Clear</button>
                <button onClick={() => setShowConfirmDelete(true)} className="flex-none px-6 py-5 bg-rose-50 text-rose-600 rounded-[1.5rem] font-black flex items-center justify-center hover:bg-rose-100 transition-colors"><Trash2 className="w-5 h-5"/></button>
              </div>
            </div>

            <button onClick={() => onNavigate('POS', selectedTable.id)} className="w-full py-6 bg-indigo-600 text-white rounded-[2rem] font-black shadow-2xl hover:bg-indigo-700 uppercase tracking-widest text-sm">Open Order</button>
          </div>
        )}

        {showConfirmDelete && (
          <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[60] flex items-center justify-center p-4">
            <div className="bg-white rounded-[2.5rem] p-10 max-w-sm w-full text-center shadow-3xl animate-in zoom-in-95">
              <div className="w-20 h-20 bg-rose-50 text-rose-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <AlertTriangle className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-black text-slate-800 mb-2">Remove Station?</h3>
              <p className="text-slate-500 font-medium mb-10 leading-relaxed">This will permanently delete <span className="font-bold text-slate-700">{selectedTable?.name}</span> from the system.</p>
              <div className="flex gap-4">
                <button onClick={() => setShowConfirmDelete(false)} className="flex-1 py-4 bg-slate-100 text-slate-500 rounded-2xl font-bold">Cancel</button>
                <button onClick={handleDelete} className="flex-1 py-4 bg-rose-500 text-white rounded-2xl font-bold shadow-lg shadow-rose-100">Delete</button>
              </div>
            </div>
          </div>
        )}

        {showResModal && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-[3rem] w-full max-w-md p-10 shadow-3xl">
              <div className="flex justify-between items-center mb-10">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600"><Calendar className="w-8 h-8" /></div>
                  <div><h3 className="text-2xl font-black text-slate-800">Reservation</h3><p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Book table seating</p></div>
                </div>
                <button onClick={() => setShowResModal(false)} className="p-2 hover:bg-slate-50 rounded-xl"><X className="w-8 h-8 text-slate-400" /></button>
              </div>
              <form onSubmit={handleAddReservation} className="space-y-6">
                <div><label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 px-1">Customer Name</label><input required type="text" className="w-full px-6 py-4 bg-slate-50 rounded-[1.5rem] text-sm outline-none font-bold" placeholder="Full name" value={newRes.customerName} onChange={e => setNewRes({...newRes, customerName: e.target.value})} /></div>
                <div className="grid grid-cols-2 gap-4">
                  <div><label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 px-1">Guests</label><input type="number" min="1" className="w-full px-6 py-4 bg-slate-50 rounded-[1.5rem] text-sm outline-none font-black" value={newRes.people} onChange={e => setNewRes({...newRes, people: parseInt(e.target.value) || 1})} /></div>
                  <div><label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 px-1">Time Slot</label><select className="w-full px-6 py-4 bg-slate-50 rounded-[1.5rem] text-sm outline-none font-black" value={newRes.time} onChange={e => setNewRes({...newRes, time: e.target.value})}><option>6:00 PM</option><option>7:30 PM</option><option>8:00 PM</option><option>9:00 PM</option></select></div>
                </div>
                <button type="submit" className="w-full py-5 bg-indigo-600 text-white rounded-[1.5rem] font-black shadow-2xl hover:bg-indigo-700 uppercase tracking-widest">Confirm Seating</button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TableView;
