
import React, { useState, useMemo, useEffect } from 'react';
import { Dish, DishCategory, Table, OrderType, OrderItem, OrderStatus } from '../types';
import { 
  Search, Plus, Minus, Truck, Utensils, ShoppingBag, Clock, ChefHat, 
  Flame, User, Phone, MapPin, Hash, Trash2, CheckCircle2, Edit3 
} from 'lucide-react';

interface POSViewProps {
  dishes: Dish[];
  tables: Table[];
  createOrder: (data: any) => void;
  orders: any[];
  initialTableId?: string;
  onClearPreselectedTable?: () => void;
}

const POSView: React.FC<POSViewProps> = ({ dishes, tables, createOrder, orders, initialTableId, onClearPreselectedTable }) => {
  const [activeType, setActiveType] = useState<OrderType>(OrderType.DINE_IN);
  const [cart, setCart] = useState<OrderItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<DishCategory | 'All'>('All');
  
  // Form States
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [selectedTableId, setSelectedTableId] = useState('');
  const [prepTime, setPrepTime] = useState(15);
  const [isEditingCustomTime, setIsEditingCustomTime] = useState(false);

  // Handle pre-selected table from navigation
  useEffect(() => {
    if (initialTableId) {
      setSelectedTableId(initialTableId);
      setActiveType(OrderType.DINE_IN);
      // Once consumed, tell parent to clear it so it doesn't re-select on every mount
      onClearPreselectedTable?.();
    }
  }, [initialTableId, onClearPreselectedTable]);

  const addToCart = (dish: Dish) => {
    setCart(prev => {
      const existing = prev.find(item => item.dishId === dish.id);
      if (existing) {
        return prev.map(item => item.dishId === dish.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { dishId: dish.id, name: dish.name, quantity: 1, price: dish.price, isCookingInitiated: false }];
    });
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => item.dishId === id ? { ...item, quantity: Math.max(0, item.quantity + delta) } : item).filter(i => i.quantity > 0));
  };

  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  const handleSendToKitchen = () => {
    if (cart.length === 0) {
      alert('Cart is empty!');
      return;
    }
    
    if (activeType === OrderType.DINE_IN && !selectedTableId) {
      alert('Please select a Table number for Dine-In order.');
      return;
    }
    
    // Only Delivery requires customer info now
    if (activeType === OrderType.DELIVERY && (!customerName.trim() || !customerPhone.trim() || !customerAddress.trim())) {
      alert('Please provide Customer Name, Phone, and Address for Delivery.');
      return;
    }

    const orderItems = cart.map(item => ({
      ...item,
      cookingTime: prepTime,
      timerStartedAt: new Date().toISOString(),
      isCookingInitiated: true
    }));

    createOrder({
      tableId: activeType === OrderType.DINE_IN ? selectedTableId : undefined,
      items: orderItems,
      orderType: activeType,
      customerName: customerName || (activeType === OrderType.DINE_IN ? `Table ${selectedTableId}` : 'Takeaway Customer'),
      customerPhone,
      customerAddress,
      total: subtotal * 1.18 // Including tax/service
    });

    // Reset everything for new order
    setCart([]);
    setCustomerName('');
    setCustomerPhone('');
    setCustomerAddress('');
    setSelectedTableId('');
    alert('Order successfully sent to kitchen! Order line cleared.');
  };

  const filteredDishes = dishes.filter(d => 
    (selectedCategory === 'All' || d.category === selectedCategory) &&
    (d.name.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="h-full flex flex-col md:flex-row gap-6 p-6 overflow-hidden bg-slate-50/30">
      <div className="flex-1 flex flex-col gap-6 overflow-hidden">
        {/* Type Switcher */}
        <div className="flex items-center gap-4 bg-white p-2 rounded-[2rem] shadow-sm border border-slate-100 self-start">
          {[OrderType.DINE_IN, OrderType.DELIVERY, OrderType.TAKEAWAY].map(type => (
            <button 
              key={type}
              onClick={() => {
                setActiveType(type);
                setSelectedTableId('');
              }}
              className={`flex items-center gap-2 px-6 py-3 rounded-[1.5rem] font-black uppercase tracking-widest text-[10px] transition-all ${activeType === type ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-400 hover:text-slate-600'}`}
            >
              {type === OrderType.DINE_IN && <Utensils className="w-4 h-4" />}
              {type === OrderType.DELIVERY && <Truck className="w-4 h-4" />}
              {type === OrderType.TAKEAWAY && <ShoppingBag className="w-4 h-4" />}
              {type.replace('_', ' ')}
            </button>
          ))}
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 w-5 h-5" />
            <input 
              type="text" 
              placeholder="Filter menu..." 
              className="w-full pl-14 pr-6 py-4 bg-white border border-slate-100 rounded-[1.5rem] font-bold outline-none focus:ring-4 focus:ring-indigo-50"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex gap-2 overflow-x-auto scrollbar-hide">
            {['All', ...Object.values(DishCategory)].map(cat => (
              <button key={cat} onClick={() => setSelectedCategory(cat as any)} className={`px-6 py-3 rounded-[1.25rem] text-[10px] font-black uppercase tracking-widest transition-all ${selectedCategory === cat ? 'bg-indigo-100 text-indigo-600 shadow-inner' : 'bg-white border border-slate-100 text-slate-400'}`}>{cat}</button>
            ))}
          </div>
        </div>

        {/* Menu Grid */}
        <div className="flex-1 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pb-10">
          {filteredDishes.map(dish => (
            <button key={dish.id} onClick={() => addToCart(dish)} className="group bg-white p-5 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all text-left flex flex-col relative active:scale-95">
              <div className="relative h-44 w-full rounded-[2rem] overflow-hidden mb-4">
                <img src={dish.image} alt={dish.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute top-4 right-4 bg-white/95 px-4 py-2 rounded-2xl text-indigo-600 font-black text-sm shadow-xl">${dish.price.toFixed(2)}</div>
              </div>
              <h3 className="font-black text-slate-800 text-lg tracking-tight">{dish.name}</h3>
              <p className="text-slate-400 text-xs mt-1 mb-4 line-clamp-2 font-bold">{dish.description}</p>
              <div className="mt-auto flex items-center justify-between">
                <span className="text-[9px] font-black uppercase text-slate-400 px-3 py-1.5 bg-slate-50 rounded-xl">{dish.category}</span>
                <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-all"><Plus className="w-5 h-5" /></div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* POS Cart Sidebar */}
      <div className="w-full md:w-[480px] bg-white rounded-[3.5rem] border border-slate-100 shadow-2xl flex flex-col overflow-hidden">
        <div className="p-10 border-b border-slate-50 flex items-center justify-between bg-slate-50/30">
           <h2 className="text-3xl font-black text-slate-800 tracking-tighter">Order Line</h2>
           <Trash2 className="text-slate-200 cursor-pointer hover:text-rose-500 transition-colors" onClick={() => setCart([])} />
        </div>

        <div className="flex-1 overflow-y-auto p-8 space-y-6">
          {/* Context Form */}
          <div className="space-y-4">
            {activeType === OrderType.DINE_IN && (
              <div className="space-y-4">
                <label className="block text-[11px] font-black text-indigo-600 uppercase tracking-[0.2em] px-1">Select Table (Required)</label>
                <div className="grid grid-cols-3 gap-3">
                  {tables.map(t => (
                    <button 
                      key={t.id} 
                      onClick={() => setSelectedTableId(t.id)}
                      className={`p-4 rounded-2xl border-2 transition-all text-center ${selectedTableId === t.id ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg' : 'bg-white border-slate-100 text-slate-500 hover:border-indigo-200'}`}
                    >
                      <Hash className={`w-3 h-3 mx-auto mb-1 ${selectedTableId === t.id ? 'text-white' : 'text-slate-300'}`} />
                      <span className="text-xs font-black">{t.name.split('#')[1] || t.id}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {activeType === OrderType.DELIVERY && (
              <div className="bg-slate-50 p-6 rounded-[2rem] space-y-4 border border-white shadow-inner">
                <label className="block text-[10px] font-black text-indigo-400 uppercase tracking-widest px-1">Customer Information</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
                  <input type="text" placeholder="Full Name" className="w-full pl-11 pr-4 py-3 rounded-xl bg-white border-none text-xs font-bold" value={customerName} onChange={e => setCustomerName(e.target.value)} />
                </div>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
                  <input type="text" placeholder="Phone Number" className="w-full pl-11 pr-4 py-3 rounded-xl bg-white border-none text-xs font-bold" value={customerPhone} onChange={e => setCustomerPhone(e.target.value)} />
                </div>
                <div className="relative">
                  <MapPin className="absolute left-4 top-4 w-4 h-4 text-slate-300" />
                  <textarea rows={2} placeholder="Full Delivery Address" className="w-full pl-11 pr-4 py-3 rounded-xl bg-white border-none text-xs font-bold resize-none" value={customerAddress} onChange={e => setCustomerAddress(e.target.value)} />
                </div>
              </div>
            )}

            {activeType === OrderType.TAKEAWAY && (
              <div className="bg-indigo-50/50 p-6 rounded-[2rem] border border-indigo-100/30 flex items-center gap-4">
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-indigo-600 shadow-sm"><ShoppingBag className="w-5 h-5" /></div>
                <div>
                  <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">Type: Takeaway</p>
                  <p className="text-xs font-bold text-slate-600">No customer data required.</p>
                </div>
              </div>
            )}
          </div>

          <div className="h-px bg-slate-50 my-6"></div>

          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center opacity-20 py-10">
              <ShoppingBag className="w-16 h-16 mb-4" />
              <p className="font-black uppercase text-[10px] tracking-widest">Cart is empty</p>
            </div>
          ) : (
            <div className="space-y-4">
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Selected Items</label>
              {cart.map(item => (
                <div key={item.dishId} className="flex items-center gap-4 bg-slate-50 p-4 rounded-3xl border border-white">
                  <div className="w-14 h-14 rounded-2xl bg-white overflow-hidden shadow-sm shrink-0">
                    <img src={dishes.find(d => d.id === item.dishId)?.image} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-black text-slate-800 text-sm truncate">{item.name}</h4>
                    <p className="text-indigo-600 font-black text-xs">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                  <div className="flex items-center gap-2 bg-white p-1 rounded-xl">
                    <button onClick={() => updateQuantity(item.dishId, -1)} className="w-6 h-6 rounded-lg bg-slate-50 flex items-center justify-center text-slate-400 hover:text-rose-500"><Minus className="w-3 h-3" /></button>
                    <span className="text-xs font-black w-4 text-center">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.dishId, 1)} className="w-6 h-6 rounded-lg bg-slate-50 flex items-center justify-center text-slate-400 hover:text-indigo-600"><Plus className="w-3 h-3" /></button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="p-10 bg-slate-50/50 border-t border-slate-100">
          <div className="flex justify-between items-center mb-6 px-2">
             <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Grand Total</span>
             <span className="text-4xl font-black text-indigo-600 tracking-tighter">${(subtotal * 1.18).toFixed(2)}</span>
          </div>
          
          <div className="space-y-6">
             <div className="bg-white p-5 rounded-[2rem] border border-slate-100 space-y-4">
               <div className="flex items-center justify-between px-1">
                 <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                   <Clock className="w-3 h-3" /> Prep Time (Min)
                 </span>
                 <div className="flex items-center gap-2">
                   {isEditingCustomTime ? (
                     <div className="flex items-center bg-indigo-50 rounded-lg px-2 py-1 border border-indigo-200">
                       <input 
                         type="number" 
                         className="w-12 bg-transparent text-xs font-black text-indigo-600 outline-none"
                         value={prepTime}
                         autoFocus
                         onBlur={() => setIsEditingCustomTime(false)}
                         onChange={e => setPrepTime(Math.max(1, parseInt(e.target.value) || 1))}
                       />
                       <span className="text-[9px] font-black text-indigo-400">m</span>
                     </div>
                   ) : (
                     <button 
                       onClick={() => setIsEditingCustomTime(true)}
                       className="flex items-center gap-1.5 px-3 py-1 bg-indigo-50 text-indigo-600 rounded-lg text-xs font-black border border-indigo-100 hover:bg-indigo-100 transition-colors"
                     >
                       {prepTime}m <Edit3 className="w-3 h-3" />
                     </button>
                   )}
                 </div>
               </div>
               <div className="flex gap-2">
                 {[5, 10, 15, 20, 30].map(t => (
                   <button 
                     key={t} 
                     onClick={() => { setPrepTime(t); setIsEditingCustomTime(false); }} 
                     className={`flex-1 py-2.5 rounded-xl text-[10px] font-black transition-all ${prepTime === t ? 'bg-indigo-600 text-white shadow-lg' : 'bg-slate-50 text-slate-400 border border-transparent hover:border-indigo-100'}`}
                   >
                     {t}m
                   </button>
                 ))}
               </div>
             </div>

             <button 
               onClick={handleSendToKitchen}
               disabled={cart.length === 0}
               className="w-full py-7 bg-indigo-600 text-white rounded-[2.5rem] font-black uppercase tracking-[0.4em] text-xs shadow-2xl shadow-indigo-100 hover:bg-indigo-700 hover:-translate-y-1 transition-all flex items-center justify-center gap-4 disabled:opacity-50 disabled:translate-y-0 active:scale-95"
             >
               <ChefHat className="w-5 h-5" /> Send to Kitchen
             </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default POSView;
