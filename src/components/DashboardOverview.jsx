import React, { useState, useEffect } from 'react';
import { 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area 
} from 'recharts';
import { 
  ShieldAlert, 
  Activity, 
  TrendingUp, 
  CheckCircle2, 
  AlertCircle, 
  ArrowUpRight, 
  ArrowDownRight, 
  Clock, 
  Zap,
  MoreVertical,
  BrainCircuit
} from 'lucide-react';
import { motion } from 'framer-motion';

const data = [
  { time: '00:00', alerts: 12, risk: 45 },
  { time: '04:00', alerts: 8, risk: 38 },
  { time: '08:00', alerts: 15, risk: 52 },
  { time: '12:00', alerts: 24, risk: 78 },
  { time: '16:00', alerts: 18, risk: 65 },
  { time: '20:00', alerts: 10, risk: 42 },
  { time: '23:59', alerts: 14, risk: 48 },
];

const StatCard = ({ title, value, change, icon: Icon, color, trend }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="card-gradient p-6 rounded-3xl relative overflow-hidden group hover:border-primary/50 transition-all duration-300"
  >
    <div className={`absolute top-0 right-0 w-24 h-24 -mr-8 -mt-8 bg-primary/10 rounded-full blur-3xl group-hover:bg-primary/20 transition-all duration-500`} />
    
    <div className="flex items-start justify-between mb-4">
      <div className={`p-3 rounded-2xl bg-slate-800 border border-border`}>
        <Icon className={`w-6 h-6 text-primary-neon`} />
      </div>
      <div className="flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-900/50 border border-border/50">
        {trend === 'up' ? <ArrowUpRight className="w-3 h-3 text-success-neon" /> : <ArrowDownRight className="w-3 h-3 text-danger-neon" />}
        <span className={`text-xs font-bold ${trend === 'up' ? 'text-success-neon' : 'text-danger-neon'}`}>{change}</span>
      </div>
    </div>
    
    <div>
      <p className="text-sm font-medium text-slate-400 mb-1">{title}</p>
      <h3 className="text-3xl font-bold text-slate-100">{value}</h3>
    </div>
  </motion.div>
);

const RiskMeter = ({ score }) => {
  const getColor = (s) => {
    if (s < 30) return '#10b981';
    if (s < 70) return '#f59e0b';
    return '#ef4444';
  };
  
  const color = getColor(score);
  const circumference = 2 * Math.PI * 45;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className="relative flex flex-col items-center justify-center p-6 card-gradient rounded-3xl h-full">
      <h4 className="text-sm font-semibold text-slate-400 mb-6 uppercase tracking-wider">System Risk Level</h4>
      
      <div className="relative w-48 h-48">
        <svg className="w-full h-full -rotate-90">
          <circle
            cx="96" cy="96" r="45"
            stroke="currentColor" strokeWidth="12"
            fill="transparent"
            className="text-slate-800"
          />
          <motion.circle
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            cx="96" cy="96" r="45"
            stroke={color} strokeWidth="12"
            strokeDasharray={circumference}
            fill="transparent"
            strokeLinecap="round"
            style={{ filter: `drop-shadow(0 0 8px ${color}80)` }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.span 
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-5xl font-black text-slate-100"
          >
            {score}
          </motion.span>
          <span className="text-xs font-bold text-slate-500 uppercase">Score Index</span>
        </div>
      </div>
      
      <div className="mt-8 grid grid-cols-3 gap-4 w-full text-center">
        <div>
          <p className="text-xs text-slate-500 mb-1 font-medium">Safe</p>
          <div className="h-1.5 rounded-full bg-success/20">
            <div className="h-full w-full bg-success rounded-full opacity-30" />
          </div>
        </div>
        <div>
          <p className="text-xs text-slate-500 mb-1 font-medium">Elevated</p>
          <div className="h-1.5 rounded-full bg-warning/20">
            <div className="h-full w-full bg-warning rounded-full opacity-30" />
          </div>
        </div>
        <div>
          <p className="text-xs text-slate-500 mb-1 font-medium">Critical</p>
          <div className="h-1.5 rounded-full bg-danger/20">
            <div className="h-full w-full bg-danger rounded-full opacity-30" />
          </div>
        </div>
      </div>
    </div>
  );
};

const RecentAlerts = () => {
  const alerts = [
    { id: 1, user: 'User_4829', action: 'High-Value Transfer', risk: 85, time: '2 mins ago', status: 'Pending' },
    { id: 2, user: 'User_1032', action: 'Unusual Login Location', risk: 42, time: '15 mins ago', status: 'Reviewing' },
    { id: 3, user: 'User_9941', action: 'Multiple Small Deposits', risk: 72, time: '42 mins ago', status: 'Pending' },
    { id: 4, user: 'User_2283', action: 'Account Limit Change', risk: 28, time: '1 hr ago', status: 'Cleared' },
  ];

  return (
    <div className="card-gradient rounded-3xl p-6 h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <h4 className="text-lg font-bold text-slate-100 flex items-center gap-2">
          <AlertCircle className="w-5 h-5 text-warning-neon" />
          Critical Alerts
        </h4>
        <button className="text-xs font-bold text-primary-neon hover:text-primary transition-colors uppercase tracking-widest">
          View All
        </button>
      </div>
      
      <div className="space-y-4 flex-1">
        {alerts.map((alert, idx) => (
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            key={alert.id} 
            className="flex items-center gap-4 p-4 rounded-2xl bg-slate-900/40 border border-border/50 hover:border-primary/30 hover:bg-slate-900/60 transition-all cursor-pointer group"
          >
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
              alert.risk > 70 ? 'bg-danger/10 text-danger-neon' : 'bg-warning/10 text-warning-neon'
            }`}>
              <ShieldAlert className="w-6 h-6" />
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-0.5">
                <p className="text-sm font-bold text-slate-200 truncate">{alert.user}</p>
                <span className={`text-[10px] font-black px-2 py-0.5 rounded-full ${
                  alert.risk > 70 ? 'bg-danger/20 text-danger-neon' : 'bg-warning/20 text-warning-neon'
                }`}>
                  {alert.risk} RISK
                </span>
              </div>
              <p className="text-xs text-slate-400 font-medium mb-1">{alert.action}</p>
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1 text-[10px] text-slate-500 font-medium">
                  <Clock className="w-3 h-3" />
                  {alert.time}
                </span>
                <span className="text-[10px] font-bold uppercase text-primary-neon opacity-70 group-hover:opacity-100 transition-opacity">
                  {alert.status}
                </span>
              </div>
            </div>
            
            <button className="p-1.5 rounded-lg hover:bg-slate-800 transition-colors text-slate-500">
              <MoreVertical className="w-4 h-4" />
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

const DashboardOverview = () => {
  const [riskScore, setRiskScore] = useState(64);

  // Simulate real-time data
  useEffect(() => {
    const interval = setInterval(() => {
      setRiskScore(prev => {
        const delta = Math.floor(Math.random() * 5) - 2;
        return Math.max(0, Math.min(100, prev + delta));
      });
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="p-8 space-y-8 max-w-[1600px] mx-auto">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-black text-slate-100 tracking-tight">Security Command Center</h2>
          <p className="text-slate-400 mt-1 font-medium">Real-time fraud surveillance and behavioral analytics.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-success/10 text-success-neon px-4 py-2 rounded-xl border border-success/20 text-xs font-bold animate-pulse">
            <Zap className="w-3.5 h-3.5 fill-current" />
            LIVE MONITORING ACTIVE
          </div>
          <button className="bg-primary hover:bg-primary-neon text-white px-6 py-2 rounded-xl font-bold text-sm transition-all shadow-[0_4px_12px_rgba(59,130,246,0.3)] hover:shadow-[0_4px_20px_rgba(59,130,246,0.5)]">
            Run Manual Audit
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Alerts (24h)" 
          value="1,284" 
          change="+12.5%" 
          icon={AlertCircle} 
          color="primary" 
          trend="up" 
        />
        <StatCard 
          title="High Risk Cases" 
          value="42" 
          change="-3.2%" 
          icon={ShieldAlert} 
          color="danger" 
          trend="down" 
        />
        <StatCard 
          title="Avg. Risk Score" 
          value="64.2" 
          change="+4.1%" 
          icon={Activity} 
          color="warning" 
          trend="up" 
        />
        <StatCard 
          title="Safe Transactions" 
          value="98.2%" 
          change="+0.4%" 
          icon={CheckCircle2} 
          color="success" 
          trend="up" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="card-gradient rounded-3xl p-6">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h4 className="text-lg font-bold text-slate-100 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-primary-neon" />
                  Transaction & Risk Trends
                </h4>
                <p className="text-xs text-slate-500 font-medium">Monitoring activity spikes across global nodes</p>
              </div>
              <div className="flex gap-2">
                {['24H', '7D', '30D'].map(period => (
                  <button key={period} className={`px-3 py-1 rounded-lg text-[10px] font-bold border transition-all ${
                    period === '24H' ? 'bg-primary/20 border-primary/50 text-primary-neon' : 'bg-transparent border-border text-slate-500 hover:text-slate-300'
                  }`}>
                    {period}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="h-[350px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="colorAlerts" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorRisk" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                  <XAxis 
                    dataKey="time" 
                    stroke="#475569" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false} 
                    dy={10}
                  />
                  <YAxis 
                    stroke="#475569" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false} 
                    dx={-10}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#0f172a', 
                      borderColor: '#1e293b', 
                      borderRadius: '16px',
                      boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)'
                    }}
                    itemStyle={{ fontSize: '12px', fontWeight: 'bold' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="alerts" 
                    stroke="#3b82f6" 
                    strokeWidth={3}
                    fillOpacity={1} 
                    fill="url(#colorAlerts)" 
                  />
                  <Area 
                    type="monotone" 
                    dataKey="risk" 
                    stroke="#ef4444" 
                    strokeWidth={3}
                    fillOpacity={1} 
                    fill="url(#colorRisk)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <RecentAlerts />
            <div className="card-gradient rounded-3xl p-6">
              <h4 className="text-lg font-bold text-slate-100 mb-6 flex items-center gap-2">
                <BrainCircuit className="w-5 h-5 text-secondary-neon" />
                AI Efficiency
              </h4>
              <div className="space-y-6">
                {[
                  { label: 'Detection Accuracy', value: 99.4, color: '#3b82f6' },
                  { label: 'False Positive Rate', value: 0.12, color: '#10b981' },
                  { label: 'Processing Speed', value: 42, unit: 'ms', color: '#8b5cf6' }
                ].map((item, idx) => (
                  <div key={idx}>
                    <div className="flex justify-between text-sm font-bold mb-2">
                      <span className="text-slate-400">{item.label}</span>
                      <span style={{ color: item.color }}>{item.value}{item.unit || '%'}</span>
                    </div>
                    <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${item.value > 1 ? item.value : item.value * 100}%` }}
                        transition={{ duration: 1, delay: idx * 0.2 }}
                        style={{ backgroundColor: item.color }}
                        className="h-full rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-8 p-4 bg-secondary/5 rounded-2xl border border-secondary/20">
                <p className="text-xs text-secondary-neon font-bold flex items-center gap-2 mb-2">
                  <Zap className="w-3 h-3 fill-current" />
                  AI INSIGHT
                </p>
                <p className="text-xs text-slate-400 leading-relaxed italic">
                  "ML models have optimized transaction verification paths, reducing latency by 12% in the EMEA region over the last 6 hours."
                </p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="space-y-8">
          <RiskMeter score={riskScore} />
          <div className="card-gradient rounded-3xl p-6">
            <h4 className="text-sm font-semibold text-slate-400 mb-4 uppercase tracking-wider">Geographic Activity</h4>
            <div className="space-y-4">
              {[
                { country: 'North America', status: 'Elevated', color: 'text-warning-neon' },
                { country: 'Europe', status: 'Stable', color: 'text-success-neon' },
                { country: 'Asia-Pacific', status: 'Critical', color: 'text-danger-neon' },
                { country: 'South America', status: 'Stable', color: 'text-success-neon' }
              ].map((loc, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-slate-900/40 border border-border/50">
                  <span className="text-sm font-bold text-slate-300">{loc.country}</span>
                  <span className={`text-[10px] font-black uppercase ${loc.color}`}>{loc.status}</span>
                </div>
              ))}
            </div>
            <button className="w-full mt-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold transition-all border border-border/50 uppercase tracking-widest">
              Open Global Map
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardOverview;
