import React from 'react';
import { 
  LayoutDashboard, 
  AlertTriangle, 
  ArrowLeftRight, 
  Share2, 
  BrainCircuit, 
  Settings,
  ShieldCheck
} from 'lucide-react';

const Sidebar = ({ activeTab, setActiveTab, isOpen }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'alerts', label: 'Alerts', icon: AlertTriangle },
    { id: 'transactions', label: 'Transactions', icon: ArrowLeftRight },
    { id: 'flow', label: 'Fund Flow Graph', icon: Share2 },
    { id: 'insights', label: 'AI Insights', icon: BrainCircuit },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  if (!isOpen) return null;

  return (
    <div className="w-64 bg-card border-r border-border h-screen sticky top-0 flex flex-col transition-all duration-300">
      <div className="p-6 flex items-center gap-3">
        <div className="p-2 bg-primary/20 rounded-lg">
          <ShieldCheck className="w-6 h-6 text-primary-neon" />
        </div>
        <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-neon to-secondary-neon">
          TraceGuard AI
        </h1>
      </div>
      
      <nav className="flex-1 px-4 py-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                isActive 
                  ? 'bg-primary/10 text-primary-neon border border-primary/20' 
                  : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-primary-neon' : ''}`} />
              <span className="font-medium">{item.label}</span>
              {isActive && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-primary-neon shadow-[0_0_8px_rgba(96,165,250,0.8)]" />
              )}
            </button>
          );
        })}
      </nav>
      
      <div className="p-4 border-t border-border">
        <div className="bg-slate-900/50 rounded-2xl p-4 border border-border/50">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-sm font-bold">
              JD
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-200">John Doe</p>
              <p className="text-xs text-slate-500">Lead Analyst</p>
            </div>
          </div>
          <button className="w-full py-2 text-xs font-medium text-slate-400 hover:text-slate-200 transition-colors">
            Log out
          </button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
