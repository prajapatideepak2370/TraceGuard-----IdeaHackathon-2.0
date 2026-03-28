import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  ChevronRight, 
  AlertTriangle, 
  ShieldAlert, 
  MoreVertical, 
  ExternalLink, 
  Download,
  Info,
  BrainCircuit,
  Zap,
  Clock,
  MapPin,
  Fingerprint
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const alertsData = [
  { id: 'AL-9021', user: 'Mark Stevenson', userId: 'USR-8821', action: 'High-Value Wire Transfer', risk: 92, status: 'Critical', time: '2026-03-28 14:22:10', amount: '$45,000', location: 'Dubai, UAE', reason: 'Unusual transfer amount for user profile + rapid account clearing attempt detected by ML model "Sentinel-X".' },
  { id: 'AL-9020', user: 'Sarah Jenkins', userId: 'USR-1209', action: 'Multiple Small Deposits', risk: 78, status: 'Reviewing', time: '2026-03-28 13:58:42', amount: '$500 x 12', location: 'London, UK', reason: 'Structured deposit pattern identified as potential money laundering (smurfing) attempt.' },
  { id: 'AL-9019', user: 'David Chen', userId: 'USR-4432', action: 'New Device Login', risk: 45, status: 'Pending', time: '2026-03-28 13:45:15', amount: 'N/A', location: 'Singapore', reason: 'Login from unrecognized hardware fingerprint in a new geographic region within 30 minutes of last login.' },
  { id: 'AL-9018', user: 'Emily White', userId: 'USR-7761', action: 'International ATM Withdrawal', risk: 84, status: 'Critical', time: '2026-03-28 12:30:05', amount: '$2,000', location: 'Moscow, RU', reason: 'Impossible travel detected: Account used in New York 4 hours ago. Transaction blocked.' },
  { id: 'AL-9017', user: 'Robert Miller', userId: 'USR-3321', action: 'Crypto Exchange Funding', risk: 62, status: 'Reviewing', time: '2026-03-28 11:15:22', amount: '$12,500', location: 'Berlin, DE', reason: 'Large transfer to high-risk merchant (unregulated crypto exchange) from an account with no prior crypto activity.' },
  { id: 'AL-9016', user: 'Lisa Wong', userId: 'USR-5540', action: 'Account Password Reset', risk: 25, status: 'Cleared', time: '2026-03-28 10:42:00', amount: 'N/A', location: 'Toronto, CA', reason: 'Standard password reset via verified email. Biometric authentication successful.' },
];

const AIExplanation = ({ alert, onClose }) => {
  if (!alert) return null;
  
  return (
    <motion.div 
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      className="fixed inset-y-0 right-0 w-full max-w-md bg-card border-l border-border shadow-2xl z-[100] p-8 overflow-y-auto"
    >
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-secondary/10 rounded-lg">
            <BrainCircuit className="w-6 h-6 text-secondary-neon" />
          </div>
          <h3 className="text-xl font-bold text-slate-100">AI Investigation</h3>
        </div>
        <button 
          onClick={onClose}
          className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 transition-colors"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>
      
      <div className="space-y-8">
        <section className="p-6 rounded-2xl bg-slate-900/50 border border-border/50">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-black uppercase text-slate-500 tracking-widest">Risk Summary</span>
            <span className={`text-xs font-black px-2 py-1 rounded-full ${
              alert.risk > 70 ? 'bg-danger/20 text-danger-neon' : 'bg-warning/20 text-warning-neon'
            }`}>
              {alert.risk}/100 SCORE
            </span>
          </div>
          <p className="text-sm text-slate-300 leading-relaxed font-medium italic">
            "{alert.reason}"
          </p>
        </section>
        
        <section>
          <h4 className="text-xs font-black uppercase text-slate-500 tracking-widest mb-4">Transaction Details</h4>
          <div className="space-y-3">
            {[
              { label: 'Alert ID', value: alert.id, icon: Info },
              { label: 'User Name', value: alert.user, icon: Fingerprint },
              { label: 'User ID', value: alert.userId, icon: Fingerprint },
              { label: 'Timestamp', value: alert.time, icon: Clock },
              { label: 'Location', value: alert.location, icon: MapPin },
              { label: 'Amount', value: alert.amount, icon: Zap },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-slate-900/30 border border-border/30 hover:bg-slate-900/50 transition-colors">
                <div className="flex items-center gap-3">
                  <item.icon className="w-4 h-4 text-slate-500" />
                  <span className="text-xs font-semibold text-slate-400">{item.label}</span>
                </div>
                <span className="text-xs font-bold text-slate-200">{item.value}</span>
              </div>
            ))}
          </div>
        </section>
        
        <section>
          <h4 className="text-xs font-black uppercase text-slate-500 tracking-widest mb-4">Evidence & Log Analysis</h4>
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-slate-900/30 border-l-2 border-primary-neon">
              <p className="text-[10px] font-black text-primary-neon uppercase mb-1">Behavioral Match</p>
              <p className="text-xs text-slate-300">Transaction matches known "Quick-Clear" fraud pattern signature (Score: 0.88).</p>
            </div>
            <div className="p-4 rounded-xl bg-slate-900/30 border-l-2 border-secondary-neon">
              <p className="text-[10px] font-black text-secondary-neon uppercase mb-1">Network Proximity</p>
              <p className="text-xs text-slate-300">Recipient account has indirect link to 2 blacklisted wallets (Distance: 3 nodes).</p>
            </div>
          </div>
        </section>
        
        <div className="pt-8 flex flex-col gap-3">
          <button className="w-full py-4 bg-danger hover:bg-danger-neon text-white font-bold rounded-2xl transition-all shadow-[0_4px_12px_rgba(239,68,68,0.3)]">
            Freeze Account
          </button>
          <button className="w-full py-4 bg-primary hover:bg-primary-neon text-white font-bold rounded-2xl transition-all shadow-[0_4px_12px_rgba(59,130,246,0.3)]">
            Mark as False Positive
          </button>
          <button className="w-full py-4 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold rounded-2xl transition-all border border-border">
            Escalate to Senior Analyst
          </button>
        </div>
      </div>
    </motion.div>
  );
};

const AlertsPage = () => {
  const [selectedAlert, setSelectedAlert] = useState(null);
  const [filter, setFilter] = useState('All');

  const filteredAlerts = filter === 'All' 
    ? alertsData 
    : alertsData.filter(a => a.status === filter);

  return (
    <div className="p-8 max-w-[1600px] mx-auto min-h-screen relative">
      <header className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-3xl font-black text-slate-100 tracking-tight">Security Alerts</h2>
          <p className="text-slate-400 mt-1 font-medium">Detailed investigation of suspicious behavioral patterns.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2.5 bg-slate-800 hover:bg-slate-700 rounded-xl text-sm font-bold text-slate-200 border border-border transition-all">
            <Download className="w-4 h-4" />
            Export Report
          </button>
          <button className="flex items-center gap-2 px-6 py-2.5 bg-primary hover:bg-primary-neon rounded-xl text-sm font-bold text-white transition-all shadow-lg">
            Batch Resolve
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
        {[
          { label: 'Unresolved', value: 12, color: '#ef4444' },
          { label: 'In Review', value: 8, color: '#f59e0b' },
          { label: 'Resolved Today', value: 154, color: '#10b981' },
          { label: 'System Uptime', value: '99.9%', color: '#3b82f6' }
        ].map((stat, idx) => (
          <div key={idx} className="card-gradient p-5 rounded-2xl border border-border/50">
            <p className="text-xs font-black uppercase text-slate-500 tracking-widest mb-1">{stat.label}</p>
            <h4 className="text-2xl font-black" style={{ color: stat.color }}>{stat.value}</h4>
          </div>
        ))}
      </div>

      <div className="card-gradient rounded-3xl overflow-hidden border border-border/50">
        <div className="p-6 border-b border-border bg-slate-900/30 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            {['All', 'Critical', 'Reviewing', 'Pending', 'Cleared'].map(f => (
              <button 
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  filter === f 
                    ? 'bg-primary/10 text-primary-neon border border-primary/30' 
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 border border-transparent'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
          
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
              <input 
                type="text" 
                placeholder="Search alerts..." 
                className="bg-slate-900/50 border border-border rounded-xl pl-10 pr-4 py-2 text-xs w-64 focus:outline-none focus:border-primary/50"
              />
            </div>
            <button className="p-2 border border-border rounded-xl hover:bg-slate-800 text-slate-400 transition-all">
              <Filter className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-900/20 border-b border-border">
                <th className="px-6 py-4 text-xs font-black text-slate-500 uppercase tracking-widest">Alert ID</th>
                <th className="px-6 py-4 text-xs font-black text-slate-500 uppercase tracking-widest">User Details</th>
                <th className="px-6 py-4 text-xs font-black text-slate-500 uppercase tracking-widest">Activity</th>
                <th className="px-6 py-4 text-xs font-black text-slate-500 uppercase tracking-widest">Risk Score</th>
                <th className="px-6 py-4 text-xs font-black text-slate-500 uppercase tracking-widest">Status</th>
                <th className="px-6 py-4 text-xs font-black text-slate-500 uppercase tracking-widest">Time</th>
                <th className="px-6 py-4 text-xs font-black text-slate-500 uppercase tracking-widest text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/50">
              {filteredAlerts.map((alert) => (
                <tr 
                  key={alert.id} 
                  className="hover:bg-slate-800/30 transition-colors group cursor-pointer"
                  onClick={() => setSelectedAlert(alert)}
                >
                  <td className="px-6 py-5">
                    <span className="text-xs font-bold text-primary-neon bg-primary/10 px-2 py-1 rounded-lg">
                      {alert.id}
                    </span>
                  </td>
                  <td className="px-6 py-5">
                    <div>
                      <p className="text-sm font-bold text-slate-200 group-hover:text-primary-neon transition-colors">{alert.user}</p>
                      <p className="text-[10px] font-medium text-slate-500">{alert.userId}</p>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-semibold text-slate-300">{alert.action}</p>
                      <span className="text-[10px] font-black text-slate-500 px-1.5 py-0.5 rounded-md bg-slate-900 border border-border">
                        {alert.amount}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-2 bg-slate-800 rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full ${
                            alert.risk > 70 ? 'bg-danger' : alert.risk > 40 ? 'bg-warning' : 'bg-success'
                          }`}
                          style={{ width: `${alert.risk}%` }}
                        />
                      </div>
                      <span className={`text-xs font-black ${
                        alert.risk > 70 ? 'text-danger-neon' : alert.risk > 40 ? 'text-warning-neon' : 'text-success-neon'
                      }`}>
                        {alert.risk}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <span className={`text-[10px] font-black uppercase px-2 py-1 rounded-lg ${
                      alert.status === 'Critical' ? 'bg-danger/10 text-danger-neon' :
                      alert.status === 'Reviewing' ? 'bg-warning/10 text-warning-neon' :
                      alert.status === 'Pending' ? 'bg-primary/10 text-primary-neon' :
                      'bg-success/10 text-success-neon'
                    }`}>
                      {alert.status}
                    </span>
                  </td>
                  <td className="px-6 py-5">
                    <p className="text-xs font-medium text-slate-400">{alert.time.split(' ')[1]}</p>
                    <p className="text-[10px] text-slate-600">{alert.time.split(' ')[0]}</p>
                  </td>
                  <td className="px-6 py-5 text-right">
                    <button className="p-2 hover:bg-slate-700 rounded-lg text-slate-500 group-hover:text-slate-200 transition-all">
                      <ExternalLink className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="p-4 border-t border-border bg-slate-900/10 flex items-center justify-between">
          <p className="text-xs text-slate-500 font-medium">Showing {filteredAlerts.length} of 1,284 total security alerts</p>
          <div className="flex gap-2">
            <button className="px-3 py-1.5 bg-slate-800 border border-border rounded-lg text-[10px] font-bold text-slate-400 hover:text-slate-200 transition-all">Previous</button>
            <button className="px-3 py-1.5 bg-primary border border-primary-neon/30 rounded-lg text-[10px] font-bold text-white transition-all">Next</button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {selectedAlert && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedAlert(null)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[90]"
            />
            <AIExplanation 
              alert={selectedAlert} 
              onClose={() => setSelectedAlert(null)} 
            />
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AlertsPage;
