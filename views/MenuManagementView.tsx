
import React, { useState, useRef } from 'react';
import { Dish, DishCategory } from '../types';
import { Search, Plus, Edit2, Trash2, X, Image as ImageIcon, DollarSign, Type, FileText, Upload, Cloud } from 'lucide-react';

interface MenuManagementViewProps {
  dishes: Dish[];
  updateDish: (dish: Dish) => void;
  deleteDish: (id: string) => void;
  addDish: (dish: Omit<Dish, 'id'>) => void;
}

const MenuManagementView: React.FC<MenuManagementViewProps> = ({ dishes, updateDish, deleteDish, addDish }) => {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<DishCategory | 'All'>('All');
  const [isAdding, setIsAdding] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Form State
  const [formData, setFormData] = useState<Omit<Dish, 'id'>>({
    name: '',
    price: 0,
    category: DishCategory.LUNCH,
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=1000&auto=format&fit=crop',
    available: true,
    description: ''
  });
  
  const filteredDishes = dishes.filter(d => 
    (filter === 'All' || d.category === filter) &&
    (d.name.toLowerCase().includes(search.toLowerCase()))
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || formData.price <= 0) return;
    addDish(formData);
    setIsAdding(false);
    // Reset form to defaults
    setFormData({
      name: '',
      price: 0,
      category: DishCategory.LUNCH,
      image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=1000&auto=format&fit=crop',
      available: true,
      description: ''
    });
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, image: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerUpload = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="p-8 space-y-8 animate-in fade-in duration-500 relative h-full overflow-y-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black text-slate-800 tracking-tighter">Kitchen Catalog</h1>
          <p className="text-slate-500 mt-1 font-medium">Configure menu items, seasonal pricing, and inventory status.</p>
        </div>
        <button 
          onClick={() => setIsAdding(true)}
          className="px-8 py-4 bg-indigo-600 text-white rounded-[1.5rem] font-bold hover:bg-indigo-700 shadow-2xl shadow-indigo-100 transition-all flex items-center gap-3 active:scale-95 group"
        >
          <Plus className="w-6 h-6 group-hover:rotate-90 transition-transform" />
          <span className="uppercase tracking-[0.1em] text-sm">Add New Dish</span>
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white p-6 rounded-[2.5rem] border border-slate-100 shadow-sm">
        <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-hide">
          {['All', ...Object.values(DishCategory)].map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat as any)}
              className={`px-6 py-3 rounded-2xl text-xs font-black uppercase tracking-widest transition-all whitespace-nowrap ${
                filter === cat 
                ? 'bg-indigo-100 text-indigo-600 shadow-sm' 
                : 'bg-slate-50 text-slate-400 hover:bg-slate-100 hover:text-slate-600'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="relative w-full md:w-96">
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 w-5 h-5" />
          <input 
            type="text" 
            placeholder="Search catalog by name..."
            className="w-full pl-14 pr-6 py-4 bg-slate-50 border-none rounded-[1.5rem] focus:outline-none focus:ring-4 focus:ring-indigo-50 transition-all font-bold text-slate-700"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 pb-32">
        {filteredDishes.map(dish => (
          <div key={dish.id} className="group bg-white rounded-[3rem] border border-slate-100 shadow-sm overflow-hidden hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.1)] transition-all duration-700">
            <div className="relative h-60 w-full overflow-hidden">
              <img src={dish.image} alt={dish.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
              <div className="absolute top-6 left-6">
                <span className="px-4 py-1.5 bg-white/95 backdrop-blur rounded-2xl text-[9px] font-black uppercase tracking-[0.2em] text-indigo-600 shadow-xl">
                  {dish.category}
                </span>
              </div>
              <div className="absolute top-6 right-6 flex gap-2 translate-x-4 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-500">
                <button className="p-3 bg-white rounded-2xl shadow-2xl hover:text-indigo-600 transition-all active:scale-90">
                  <Edit2 className="w-5 h-5" />
                </button>
                <button 
                  onClick={() => deleteDish(dish.id)}
                  className="p-3 bg-white rounded-2xl shadow-2xl hover:text-rose-500 transition-all active:scale-90"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="p-8">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-black text-slate-800 tracking-tight line-clamp-1">{dish.name}</h3>
                <span className="text-2xl font-black text-indigo-600 tracking-tighter">${dish.price.toFixed(2)}</span>
              </div>
              <p className="text-slate-500 text-sm mb-10 line-clamp-2 h-10 font-bold leading-relaxed">{dish.description}</p>
              
              <div className="flex items-center justify-between pt-6 border-t border-slate-50">
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${dish.available ? 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.4)]' : 'bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.4)]'} transition-all`}></div>
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{dish.available ? 'Available' : 'Out of Stock'}</span>
                </div>
                <button 
                  onClick={() => updateDish({ ...dish, available: !dish.available })}
                  className={`w-14 h-7 rounded-full relative transition-all duration-700 ${dish.available ? 'bg-indigo-600 shadow-xl shadow-indigo-100' : 'bg-slate-200'}`}
                >
                  <div className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-all duration-500 ${dish.available ? 'left-8 shadow-md' : 'left-1'}`}></div>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add Dish Modal */}
      {isAdding && (
        <div className="fixed inset-0 bg-slate-900/70 backdrop-blur-xl z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-[4rem] w-full max-w-5xl overflow-hidden shadow-[0_60px_120px_-30px_rgba(0,0,0,0.3)] animate-in zoom-in-95 duration-500 border border-white/20">
            <div className="px-12 py-10 border-b border-slate-100 flex justify-between items-center bg-slate-50/40">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 bg-indigo-600 rounded-[2rem] flex items-center justify-center text-white shadow-[0_20px_40px_rgba(79,70,229,0.3)]">
                  <Plus className="w-8 h-8" />
                </div>
                <div>
                  <h2 className="text-3xl font-black text-slate-800 tracking-tighter">Kitchen Integration</h2>
                  <p className="text-xs text-slate-400 font-black uppercase tracking-[0.2em] mt-1">Append new culinary asset</p>
                </div>
              </div>
              <button onClick={() => setIsAdding(false)} className="p-5 hover:bg-white rounded-[2rem] transition-all group active:scale-90">
                <X className="w-10 h-10 text-slate-300 group-hover:text-slate-600 transition-colors" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-12">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                {/* Left Panel: Text Metadata */}
                <div className="space-y-10">
                  <div className="space-y-2">
                    <label className="block text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] px-1">Menu Label</label>
                    <div className="relative group">
                      <Type className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 group-focus-within:text-indigo-500 transition-colors" />
                      <input 
                        required
                        type="text" 
                        placeholder="e.g. Braised Beef Ragu"
                        className="w-full pl-16 pr-8 py-6 bg-slate-50 border border-slate-100 rounded-[2rem] outline-none focus:ring-8 focus:ring-indigo-50 focus:bg-white transition-all font-black text-slate-800 text-lg placeholder:text-slate-300"
                        value={formData.name}
                        onChange={e => setFormData({...formData, name: e.target.value})}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="block text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] px-1">Retail Price</label>
                      <div className="relative group">
                        <DollarSign className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 group-focus-within:text-indigo-500 transition-colors" />
                        <input 
                          required
                          type="number" 
                          step="0.01"
                          placeholder="0.00"
                          className="w-full pl-16 pr-8 py-6 bg-slate-50 border border-slate-100 rounded-[2rem] outline-none focus:ring-8 focus:ring-indigo-50 focus:bg-white transition-all font-black text-slate-800 text-lg placeholder:text-slate-300"
                          value={formData.price}
                          onChange={e => setFormData({...formData, price: parseFloat(e.target.value) || 0})}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="block text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] px-1">Classification</label>
                      <div className="relative">
                        <select 
                          className="w-full px-8 py-6 bg-slate-50 border border-slate-100 rounded-[2rem] outline-none focus:ring-8 focus:ring-indigo-50 focus:bg-white transition-all font-black text-slate-800 appearance-none cursor-pointer text-lg"
                          value={formData.category}
                          onChange={e => setFormData({...formData, category: e.target.value as DishCategory})}
                        >
                          {Object.values(DishCategory).map(cat => (
                            <option key={cat} value={cat}>{cat}</option>
                          ))}
                        </select>
                        <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-slate-300">
                          <Plus className="w-5 h-5 rotate-45" />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] px-1">Culinary Profile</label>
                    <div className="relative group">
                      <FileText className="absolute left-6 top-6 w-5 h-5 text-slate-300 group-focus-within:text-indigo-500 transition-colors" />
                      <textarea 
                        rows={4}
                        placeholder="Detail the ingredients, preparation method, and allergy warnings..."
                        className="w-full pl-16 pr-8 py-6 bg-slate-50 border border-slate-100 rounded-[2rem] outline-none focus:ring-8 focus:ring-indigo-50 focus:bg-white transition-all font-bold text-slate-800 resize-none leading-relaxed placeholder:text-slate-300"
                        value={formData.description}
                        onChange={e => setFormData({...formData, description: e.target.value})}
                      ></textarea>
                    </div>
                  </div>
                </div>

                {/* Right Panel: Multimedia Upload */}
                <div className="space-y-10">
                  <div className="space-y-2">
                    <label className="block text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] px-1">Primary Asset (Image)</label>
                    <input 
                      type="file" 
                      accept="image/*" 
                      className="hidden" 
                      ref={fileInputRef}
                      onChange={handleImageUpload}
                    />
                    <div 
                      onClick={triggerUpload}
                      className="relative w-full aspect-[4/3] bg-slate-50 rounded-[3rem] border-4 border-dashed border-slate-100 flex flex-col items-center justify-center cursor-pointer hover:border-indigo-200 hover:bg-indigo-50/30 transition-all overflow-hidden group shadow-inner"
                    >
                      {formData.image ? (
                        <>
                          <img src={formData.image} alt="Dish Preview" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 group-hover:opacity-40" />
                          <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-all bg-indigo-900/20">
                            <div className="w-20 h-20 bg-white/20 backdrop-blur-xl rounded-full flex items-center justify-center mb-4">
                              <Cloud className="w-10 h-10 text-white" />
                            </div>
                            <span className="text-white font-black uppercase text-sm tracking-[0.3em] drop-shadow-md">Overwrite Photo</span>
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="w-24 h-24 bg-white rounded-[2rem] flex items-center justify-center shadow-[0_20px_40px_rgba(0,0,0,0.05)] mb-6 group-hover:scale-110 transition-transform">
                            <Upload className="w-10 h-10 text-slate-400" />
                          </div>
                          <p className="text-slate-600 font-black text-lg tracking-tight">Upload dish photography</p>
                          <p className="text-slate-400 text-xs font-bold mt-2 uppercase tracking-widest">Recommended: 4:3 Aspect Ratio</p>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-10 bg-indigo-50/50 rounded-[2.5rem] border border-indigo-100/30">
                    <div className="flex items-center gap-6">
                       <div className={`w-5 h-5 rounded-full ${formData.available ? 'bg-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.5)]' : 'bg-rose-500 shadow-[0_0_20px_rgba(244,63,94,0.5)]'} transition-all duration-500`}></div>
                       <div>
                         <span className="block text-lg font-black text-indigo-900 tracking-tight">Available Instantly</span>
                         <span className="text-xs text-indigo-500 font-bold uppercase tracking-[0.1em]">Toggle to hide from digital menus</span>
                       </div>
                    </div>
                    <button 
                      type="button"
                      onClick={() => setFormData({...formData, available: !formData.available})}
                      className={`w-20 h-10 rounded-full relative transition-all duration-700 ${formData.available ? 'bg-indigo-600 shadow-2xl shadow-indigo-100' : 'bg-slate-300'}`}
                    >
                      <div className={`absolute top-2 w-6 h-6 bg-white rounded-full transition-all duration-500 ${formData.available ? 'left-12 shadow-xl' : 'left-2'}`}></div>
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex gap-8 pt-16">
                <button 
                  type="button"
                  onClick={() => setIsAdding(false)}
                  className="px-12 py-6 bg-slate-50 text-slate-400 rounded-[2rem] font-black uppercase tracking-[0.2em] text-xs hover:bg-slate-100 hover:text-slate-600 transition-all active:scale-95"
                >
                  Cancel Entry
                </button>
                <button 
                  type="submit"
                  className="flex-1 py-6 bg-indigo-600 text-white rounded-[2rem] font-black uppercase tracking-[0.4em] text-xs shadow-[0_30px_60px_-15px_rgba(79,70,229,0.4)] hover:bg-indigo-700 hover:-translate-y-2 transition-all active:scale-[0.98]"
                >
                  Commit to Kitchen
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default MenuManagementView;
