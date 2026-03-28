import React from 'react';
import { 
  Bell, 
  Search, 
  Calendar, 
  HelpCircle,
  Menu
} from 'lucide-react';

const Navbar = ({ toggleSidebar }) => {
  return (
    <div className="h-16 bg-card/80 backdrop-blur-md border-b border-border px-8 flex items-center justify-between sticky top-0 z-50">
      <div className="flex items-center gap-6">
        <button onClick={toggleSidebar} className="p-2 hover:bg-slate-800/50 rounded-lg text-slate-400">
          <Menu className="w-6 h-6" />
        </button>
        <div className="relative group hidden sm:block">
          <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-primary-neon transition-colors" />
          <input 
            type="text" 
            placeholder="Search transactions, users, or alerts..." 
            className="bg-slate-900/50 border border-border/50 rounded-xl pl-10 pr-4 py-2 w-80 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/50 transition-all"
          />
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        <div className="hidden lg:flex items-center gap-2 bg-slate-900/50 px-3 py-1.5 rounded-xl border border-border/50">
          <Calendar className="w-4 h-4 text-slate-500" />
          <span className="text-xs font-medium text-slate-400">March 28, 2026</span>
        </div>
        
        <button className="p-2 hover:bg-slate-800/50 rounded-xl relative text-slate-400 transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2.5 w-2 h-2 bg-danger-neon rounded-full border-2 border-card shadow-[0_0_8px_rgba(239,68,68,0.6)]" />
        </button>
        
        <button className="p-2 hover:bg-slate-800/50 rounded-xl text-slate-400 transition-colors">
          <HelpCircle className="w-5 h-5" />
        </button>
        
        <div className="w-px h-6 bg-border mx-2" />
        
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-primary to-secondary p-[1px]">
            <div className="w-full h-full bg-card rounded-[11px] flex items-center justify-center text-xs font-bold text-slate-200">
              JD
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
