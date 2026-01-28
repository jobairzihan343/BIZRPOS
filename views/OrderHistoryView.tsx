
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Order, OrderStatus, OrderType } from '../types';
import { 
  Search, Clock, CheckCircle2, Utensils, Truck, ShoppingBag, 
  CreditCard, Banknote, QrCode, X, ArrowRight, ChefHat, 
  Flame, Bell, Check, MapPin, Phone, Hash, User, 
  ReceiptText, Printer, Share2, MoreHorizontal
} from 'lucide-react';

interface OrderHistoryViewProps {
  orders: Order[];
  updateOrderStatus: (id: string, status: OrderStatus) => void;
  finalizePayment: (id: string) => void;
}

const OrderHistoryView: React.FC<OrderHistoryViewProps> = ({ orders, updateOrderStatus, finalizePayment }) => {
  const [tick, setTick] = useState(0);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<'CASH' | 'CARD' | 'QR' | null>(null);
  
  // Ref to track which orders have already sounded the alarm
  const alertedOrdersRef = useRef<Set<string>>(new Set());

  // Function to play alarm 3 times
  const playAlarmSequence = () => {
    try {
      const AudioContextClass = (window as any).AudioContext || (window as any).webkitAudioContext;
      if (!AudioContextClass) return;
      
      const ctx = new AudioContextClass();
      let count = 0;
      
      const interval = setInterval(() => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        
        osc.connect(gain);
        gain.connect(ctx.destination);
        
        osc.type = 'sine';
        osc.frequency.setValueAtTime(880, ctx.currentTime); // High pitch A5
        gain.gain.setValueAtTime(0, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.1, ctx.currentTime + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);
        
        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + 0.5);
        
        count++;
        if (count >= 3) {
          clearInterval(interval);
          setTimeout(() => ctx.close(), 1000);
        }
      }, 1000);
    } catch (e) {
      console.error("Audio alarm failed", e);
    }
  };

  useEffect(() => {
    const timer = setInterval(() => setTick(t => t + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  const getRemainingTime = (order: Order) => {
    const itemWithTimer = order.items.find(i => i.timerStartedAt && i.cookingTime);
    if (!itemWithTimer) return 0;
    const start = new Date(itemWithTimer.timerStartedAt!).getTime();
    const duration = itemWithTimer.cookingTime! * 60 * 1000;
    const end = start + duration;
    return Math.max(0, Math.floor((end - Date.now()) / 1000));
  };

  useEffect(() => {
    orders.forEach(order => {
      const timeLeft = getRemainingTime(order);
      
      // Auto-transition to READY when timer hits 0
      if (order.status === OrderStatus.IN_KITCHEN && timeLeft === 0) {
        updateOrderStatus(order.id, OrderStatus.READY);
        
        // Trigger Alarm if not already alerted
        if (!alertedOrdersRef.current.has(order.id)) {
          alertedOrdersRef.current.add(order.id);
          playAlarmSequence();
        }
      }
    });
  }, [tick, orders, updateOrderStatus]);

  const activeOrders = useMemo(() => 
    orders.filter(o => !o.paid).sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime()), 
  [orders]);

  const completedOrders = useMemo(() => 
    orders.filter(o => o.paid).sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime()), 
  [orders]);

  const handleAction = (order: Order) => {
    if (order.status === OrderStatus.READY) {
      if (order.orderType === OrderType.DINE_IN) {
        updateOrderStatus(order.id, OrderStatus.EATING);
      } else {
        setSelectedOrder(order);
      }
      return;
    }

    if (order.status === OrderStatus.EATING) {
      setSelectedOrder(order);
      return;
    }
    
    if (order.status === OrderStatus.IN_KITCHEN && getRemainingTime(order) === 0) {
      updateOrderStatus(order.id, OrderStatus.READY);
      return;
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleShare = () => {
    if (selectedOrder) {
      const text = `Receipt for ${selectedOrder.id}: $${selectedOrder.total.toFixed(2)}`;
      navigator.clipboard.writeText(text).then(() => {
        alert("Receipt link copied to clipboard!");
      });
    }
  };

  const OrderCard: React.FC<{ order: Order }> = ({ order }) => {
    const secondsLeft = getRemainingTime(order);
    const isReady = order.status === OrderStatus.READY || (order.status === OrderStatus.IN_KITCHEN && secondsLeft === 0);
    const mins = Math.floor(secondsLeft / 60);
    const secs = secondsLeft % 60;

    return (
      <div 
        onClick={() => handleAction(order)}
        className={`group relative bg-white p-8 rounded-[3rem] border transition-all duration-500 cursor-pointer flex flex-col md:flex-row items-center gap-8 ${
          isReady ? 'border-emerald-200 bg-emerald-50/30 ring-4 ring-emerald-50' : 'border-slate-100 shadow-sm hover:shadow-xl'
        }`}
      >
        <div className="flex items-center gap-6 flex-1 w-full">
          <div className={`w-20 h-20 rounded-[2rem] flex items-center justify-center shrink-0 shadow-lg ${
            order.status === OrderStatus.EATING ? 'bg-indigo-600 text-white' : 
            isReady ? 'bg-emerald-500 text-white animate-bounce shadow-emerald-200' : 'bg-amber-50 text-amber-500'
          }`}>
             {order.status === OrderStatus.EATING ? <Utensils /> : isReady ? <Bell /> : <Flame className="animate-pulse" />}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-4">
              <h3 className="text-2xl font-black text-slate-800 tracking-tight uppercase">
                {order.orderType} {order.tableId ? `#${order.tableId.split('#')[1] || order.tableId}` : ''}
              </h3>
              <span className={`px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-[0.2em] shadow-sm ${
                order.status === OrderStatus.EATING ? 'bg-indigo-100 text-indigo-600 border border-indigo-200' :
                isReady ? 'bg-emerald-100 text-emerald-600 border border-emerald-200' : 'bg-amber-100 text-amber-600 border border-amber-200'
              }`}>
                {order.status.replace('_', ' ')}
              </span>
            </div>
            <div className="flex flex-wrap gap-4 mt-3 text-slate-400 font-bold text-xs">
               <span className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-100">
                 <Clock className="w-3.5 h-3.5" /> {order.timestamp.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
               </span>
               <span className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-100">
                 <Hash className="w-3.5 h-3.5" /> {order.items.reduce((a, b) => a + b.quantity, 0)} Items
               </span>
               {order.customerName && (
                 <span className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-100">
                   <User className="w-3.5 h-3.5" /> {order.customerName}
                 </span>
               )}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-8 w-full md:w-auto">
          {order.status === OrderStatus.IN_KITCHEN && secondsLeft > 0 && (
            <div className="text-right">
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Kitchen Counter</p>
              <p className="text-3xl font-black text-amber-600 tracking-tighter">{mins}:{secs.toString().padStart(2, '0')}</p>
            </div>
          )}
          <div className="text-right min-w-[120px]">
            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Amount Due</p>
            <p className="text-3xl font-black text-indigo-600 tracking-tighter">${order.total.toFixed(2)}</p>
          </div>
          <div className="p-5 bg-slate-50 rounded-3xl text-slate-300 group-hover:bg-indigo-600 group-hover:text-white transition-all shadow-sm">
             <ArrowRight className="w-6 h-6" />
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="p-8 h-full overflow-y-auto space-y-12 pb-40 bg-slate-50/30">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black text-slate-800 tracking-tighter">Live Order Summary</h1>
          <p className="text-slate-500 mt-1 font-medium italic">Monitor kitchen timers, serve ready meals, and process payments.</p>
        </div>
        <div className="flex gap-4">
           <div className="px-6 py-3 bg-white border border-slate-100 rounded-2xl flex items-center gap-3 shadow-sm">
             <div className="w-3 h-3 bg-amber-500 rounded-full animate-pulse shadow-lg shadow-amber-200"></div>
             <span className="text-xs font-black uppercase text-slate-500 tracking-widest">Active Tickets: {activeOrders.length}</span>
           </div>
        </div>
      </div>

      <div className="space-y-6">
        {activeOrders.length === 0 ? (
          <div className="h-64 flex flex-col items-center justify-center bg-white rounded-[3rem] border border-dashed border-slate-200">
             <ShoppingBag className="w-12 h-12 text-slate-100 mb-4" />
             <p className="text-slate-300 font-bold uppercase text-xs tracking-widest">No Active Orders</p>
          </div>
        ) : (
          activeOrders.map(o => <OrderCard key={o.id} order={o} />)
        )}
      </div>

      {completedOrders.length > 0 && (
        <div className="pt-12">
          <h2 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-8 ml-4">Recently Closed</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {completedOrders.slice(0, 6).map(o => (
              <div key={o.id} className="bg-white p-6 rounded-[2.5rem] border border-slate-100 flex items-center justify-between opacity-70 hover:opacity-100 transition-opacity">
                <div className="flex items-center gap-4">
                   <div className="w-12 h-12 bg-emerald-50 text-emerald-500 rounded-2xl flex items-center justify-center border border-emerald-100"><CheckCircle2 /></div>
                   <div><h4 className="font-black text-slate-800 text-sm">{o.id}</h4><p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{o.orderType}</p></div>
                </div>
                <div className="text-right">
                  <span className="block font-black text-indigo-600">${o.total.toFixed(2)}</span>
                  <span className="text-[9px] font-black uppercase text-slate-300">Paid</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Payment Finalization Overlay - Resized to max-w-5xl and 80vh height */}
      {selectedOrder && (
        <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-xl z-[100] flex items-center justify-center p-6">
          <div className="bg-white rounded-[3.5rem] w-full max-w-5xl h-[80vh] overflow-hidden shadow-3xl animate-in zoom-in-95 duration-500 border border-white/20 flex flex-col md:flex-row">
             
            {/* Sidebar: Premium Receipt Section - Slightly narrower */}
            <div className="w-full md:w-[360px] bg-slate-50/50 border-r border-slate-100 flex flex-col overflow-hidden">
               <div className="p-10 pb-6 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white shadow-lg"><ReceiptText className="w-4 h-4" /></div>
                    <h2 className="text-xl font-black text-slate-800 tracking-tighter">Check</h2>
                  </div>
                  <button onClick={() => {setSelectedOrder(null); setPaymentMethod(null);}} className="p-3 bg-white rounded-xl text-slate-300 hover:text-rose-500 transition-all border border-slate-100 active:scale-95"><X className="w-5 h-5" /></button>
               </div>

               <div className="flex-1 overflow-y-auto px-10 py-2 space-y-8 scrollbar-hide">
                  <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm relative overflow-hidden group">
                     <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">ID</span>
                          <span className="text-[10px] font-black text-slate-800">{selectedOrder.id}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Type</span>
                          <span className="px-2 py-0.5 bg-indigo-50 text-indigo-600 rounded-md text-[9px] font-black uppercase tracking-widest">{selectedOrder.orderType}</span>
                        </div>
                     </div>
                  </div>

                  <div className="space-y-4">
                    <label className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] px-2">Breakdown</label>
                    <div className="space-y-3">
                      {selectedOrder.items.map((i, idx) => (
                        <div key={idx} className="flex items-center gap-3 group">
                           <div className="w-8 h-8 bg-white border border-slate-100 rounded-lg flex items-center justify-center text-[10px] font-black text-slate-400 group-hover:text-indigo-600 transition-colors">{i.quantity}x</div>
                           <div className="flex-1 min-w-0">
                              <h4 className="text-[11px] font-black text-slate-700 truncate">{i.name}</h4>
                              <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">${i.price.toFixed(2)}</p>
                           </div>
                           <span className="text-[11px] font-black text-slate-800">${(i.price * i.quantity).toFixed(2)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
               </div>

               <div className="p-10 bg-white border-t border-slate-100 shadow-[0_-20px_40px_-15px_rgba(0,0,0,0.03)]">
                  <div className="space-y-2 mb-6">
                     <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                        <span>Net</span>
                        <span>${(selectedOrder.total / 1.18).toFixed(2)}</span>
                     </div>
                     <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                        <span>Tax</span>
                        <span>${(selectedOrder.total - (selectedOrder.total / 1.18)).toFixed(2)}</span>
                     </div>
                  </div>
                  <div className="flex justify-between items-end">
                     <span className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.3em] mb-1">Due</span>
                     <span className="text-4xl font-black text-slate-800 tracking-tighter">${selectedOrder.total.toFixed(2)}</span>
                  </div>
               </div>
            </div>

            {/* Main Panel: Terminal & Payment Processing */}
            <div className="flex-1 p-12 md:p-16 flex flex-col bg-white">
               <div className="flex justify-between items-start mb-12">
                  <div>
                    <h1 className="text-4xl font-black text-slate-800 tracking-tighter">Terminal</h1>
                    <p className="text-slate-400 text-xs mt-1 font-medium">Select a secure payment method.</p>
                  </div>
                  <div className="flex gap-3">
                     <button onClick={handlePrint} className="p-3 bg-slate-50 text-slate-400 rounded-xl hover:bg-indigo-50 hover:text-indigo-600 transition-all active:scale-95"><Printer className="w-5 h-5" /></button>
                     <button onClick={handleShare} className="p-3 bg-slate-50 text-slate-400 rounded-xl hover:bg-indigo-50 hover:text-indigo-600 transition-all active:scale-95"><Share2 className="w-5 h-5" /></button>
                  </div>
               </div>

               <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 flex-1 items-start">
                  {[
                    { id: 'CARD', icon: CreditCard, label: 'Card', desc: 'Secure Terminal', color: 'bg-indigo-50 text-indigo-600', activeColor: 'bg-indigo-600' },
                    { id: 'CASH', icon: Banknote, label: 'Cash', desc: 'Manual Register', color: 'bg-emerald-50 text-emerald-600', activeColor: 'bg-emerald-600' },
                    { id: 'QR', icon: QrCode, label: 'QR Scan', desc: 'Digital Wallet', color: 'bg-amber-50 text-amber-600', activeColor: 'bg-amber-600' }
                  ].map(method => (
                    <button 
                      key={method.id}
                      onClick={() => setPaymentMethod(method.id as any)}
                      className={`p-8 rounded-[3rem] border-2 transition-all flex flex-col items-center text-center gap-4 group relative overflow-hidden ${
                        paymentMethod === method.id 
                          ? 'border-indigo-600 bg-indigo-50/20 shadow-xl scale-[1.02]' 
                          : 'border-slate-50 bg-slate-50/30 hover:border-slate-200'
                      }`}
                    >
                       <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-500 shadow-md ${
                         paymentMethod === method.id ? method.activeColor + ' text-white scale-110 shadow-indigo-100' : method.color
                       }`}>
                          <method.icon className="w-7 h-7" />
                       </div>
                       <div>
                         <span className="block font-black text-[11px] uppercase tracking-widest text-slate-800 mb-0.5">{method.label}</span>
                         <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest opacity-60">{method.desc}</span>
                       </div>
                    </button>
                  ))}
               </div>

               <div className="mt-12 pt-10 border-t border-slate-50 flex gap-4">
                  <button 
                    onClick={() => {setSelectedOrder(null); setPaymentMethod(null);}}
                    className="px-10 py-6 bg-slate-50 text-slate-400 rounded-[2rem] font-black uppercase tracking-[0.2em] text-[10px] hover:bg-slate-100 transition-all active:scale-95"
                  >
                    Cancel
                  </button>
                  <button 
                    onClick={() => {
                       finalizePayment(selectedOrder.id);
                       setSelectedOrder(null);
                       setPaymentMethod(null);
                    }}
                    disabled={!paymentMethod}
                    className={`flex-1 py-6 rounded-[2rem] font-black uppercase tracking-[0.3em] text-[11px] shadow-2xl transition-all flex items-center justify-center gap-3 active:scale-95 ${
                      paymentMethod 
                        ? 'bg-slate-900 text-white shadow-slate-200 hover:-translate-y-1' 
                        : 'bg-slate-100 text-slate-200 cursor-not-allowed'
                    }`}
                  >
                    {paymentMethod ? <><CheckCircle2 className="w-5 h-5" /> Finalize Transaction</> : 'Select Gateway'}
                  </button>
               </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderHistoryView;
