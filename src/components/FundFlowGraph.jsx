import React, { useCallback, useMemo } from 'react';
import ReactFlow, { 
  MiniMap, 
  Controls, 
  Background, 
  useNodesState, 
  useEdgesState, 
  addEdge,
  MarkerType,
  Handle,
  Position
} from 'reactflow';
import 'reactflow/dist/style.css';
import { 
  User, 
  Building2, 
  ArrowRightLeft, 
  AlertTriangle, 
  ShieldCheck, 
  Zap, 
  Search,
  Maximize2,
  RefreshCw
} from 'lucide-react';
import { motion } from 'framer-motion';

const CustomNode = ({ data }) => {
  const isSuspicious = data.risk > 70;
  const isOrigin = data.type === 'origin';

  return (
    <div className={`p-4 rounded-2xl bg-slate-900/90 backdrop-blur-md border transition-all duration-300 w-48 shadow-2xl ${
      isSuspicious ? 'border-danger/50 shadow-danger/10 neon-border-red' : 'border-border/50 hover:border-primary/50'
    }`}>
      <Handle type="target" position={Position.Top} className="w-2 h-2 !bg-primary-neon !border-none" />
      
      <div className="flex items-center gap-3 mb-3">
        <div className={`p-2 rounded-xl ${
          isSuspicious ? 'bg-danger/10 text-danger-neon' : 'bg-primary/10 text-primary-neon'
        }`}>
          {data.isEntity ? <Building2 className="w-5 h-5" /> : <User className="w-5 h-5" />}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs font-black text-slate-100 truncate">{data.label}</p>
          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-tighter">{data.id}</p>
        </div>
      </div>
      
      <div className="space-y-2">
        <div className="flex justify-between items-center text-[10px] font-bold">
          <span className="text-slate-500">RISK SCORE</span>
          <span className={isSuspicious ? 'text-danger-neon' : 'text-success-neon'}>{data.risk}</span>
        </div>
        <div className="h-1 w-full bg-slate-800 rounded-full overflow-hidden">
          <div 
            className={`h-full rounded-full ${isSuspicious ? 'bg-danger' : 'bg-success'}`}
            style={{ width: `${data.risk}%` }}
          />
        </div>
        <div className="pt-2 flex justify-between items-center">
          <span className="text-[10px] font-black text-slate-400">BALANCE</span>
          <span className="text-[10px] font-black text-slate-100">{data.balance}</span>
        </div>
      </div>

      <Handle type="source" position={Position.Bottom} className="w-2 h-2 !bg-primary-neon !border-none" />
    </div>
  );
};

const nodeTypes = {
  custom: CustomNode,
};

const initialNodes = [
  { 
    id: '1', 
    type: 'custom', 
    position: { x: 250, y: 0 }, 
    data: { label: 'Robert Miller', id: 'USR-3321', risk: 84, balance: '$142,500', isEntity: false, type: 'origin' } 
  },
  { 
    id: '2', 
    type: 'custom', 
    position: { x: 0, y: 200 }, 
    data: { label: 'CryptoExchange-Z', id: 'ENT-9942', risk: 92, balance: '$12M+', isEntity: true } 
  },
  { 
    id: '3', 
    type: 'custom', 
    position: { x: 250, y: 200 }, 
    data: { label: 'Sarah Jenkins', id: 'USR-1209', risk: 12, balance: '$8,420', isEntity: false } 
  },
  { 
    id: '4', 
    type: 'custom', 
    position: { x: 500, y: 200 }, 
    data: { label: 'Anonymous Wallet', id: 'WL-0082', risk: 98, balance: '12.4 BTC', isEntity: true } 
  },
  { 
    id: '5', 
    type: 'custom', 
    position: { x: 250, y: 400 }, 
    data: { label: 'David Chen', id: 'USR-4432', risk: 45, balance: '$21,900', isEntity: false } 
  },
];

const initialEdges = [
  { 
    id: 'e1-2', source: '1', target: '2', 
    label: '$45,000', 
    animated: true, 
    style: { stroke: '#ef4444', strokeWidth: 3 },
    labelStyle: { fill: '#ef4444', fontWeight: 900, fontSize: 10 },
    markerEnd: { type: MarkerType.ArrowClosed, color: '#ef4444' }
  },
  { 
    id: 'e1-3', source: '1', target: '3', 
    label: '$1,200', 
    style: { stroke: '#1e293b', strokeWidth: 1 },
    labelStyle: { fill: '#475569', fontWeight: 700, fontSize: 10 },
    markerEnd: { type: MarkerType.ArrowClosed, color: '#1e293b' }
  },
  { 
    id: 'e1-4', source: '1', target: '4', 
    label: '$12,500', 
    animated: true,
    style: { stroke: '#ef4444', strokeWidth: 2 },
    labelStyle: { fill: '#ef4444', fontWeight: 900, fontSize: 10 },
    markerEnd: { type: MarkerType.ArrowClosed, color: '#ef4444' }
  },
  { 
    id: 'e3-5', source: '3', target: '5', 
    label: '$400', 
    style: { stroke: '#1e293b', strokeWidth: 1 },
    markerEnd: { type: MarkerType.ArrowClosed, color: '#1e293b' }
  },
];

const FundFlowGraph = () => {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  const onConnect = useCallback((params) => setEdges((eds) => addEdge(params, eds)), [setEdges]);

  return (
    <div className="h-[calc(100vh-120px)] p-8 flex flex-col gap-8">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-black text-slate-100 tracking-tight">Fund Flow Visualizer</h2>
          <p className="text-slate-400 mt-1 font-medium">Tracing capital movement across the institutional network.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative group">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input 
              type="text" 
              placeholder="Search entity..." 
              className="bg-slate-900 border border-border rounded-xl pl-10 pr-4 py-2 text-xs w-64"
            />
          </div>
          <button className="p-2 border border-border rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300">
            <Maximize2 className="w-4 h-4" />
          </button>
          <button className="p-2 border border-border rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300">
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </header>

      <div className="flex-1 card-gradient rounded-[40px] border border-border/50 relative overflow-hidden group">
        <div className="absolute top-6 left-6 z-10 flex flex-col gap-3">
          <div className="bg-slate-900/80 backdrop-blur-md p-4 rounded-2xl border border-border/50 shadow-2xl">
            <h4 className="text-[10px] font-black uppercase text-slate-500 mb-3 tracking-widest">Live Trace Statistics</h4>
            <div className="space-y-2">
              <div className="flex items-center gap-3 text-xs font-bold text-slate-300">
                <ShieldCheck className="w-3.5 h-3.5 text-success-neon" />
                Verified Nodes: 124
              </div>
              <div className="flex items-center gap-3 text-xs font-bold text-slate-300">
                <AlertTriangle className="w-3.5 h-3.5 text-danger-neon" />
                Suspicious Paths: 3
              </div>
              <div className="flex items-center gap-3 text-xs font-bold text-slate-300">
                <Zap className="w-3.5 h-3.5 text-warning-neon" />
                Total Volume: $42.8M
              </div>
            </div>
          </div>
          
          <div className="bg-slate-900/80 backdrop-blur-md p-4 rounded-2xl border border-border/50 shadow-2xl">
            <h4 className="text-[10px] font-black uppercase text-slate-500 mb-3 tracking-widest">AI Intelligence</h4>
            <p className="text-[10px] font-medium text-slate-400 italic leading-relaxed max-w-[180px]">
              "Detected cyclical fund movement between USR-3321 and ENT-9942. High probability of laundering (Confidence: 94%)."
            </p>
          </div>
        </div>

        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          nodeTypes={nodeTypes}
          fitView
          className="bg-slate-950/20"
        >
          <Background color="#1e293b" gap={20} />
          <Controls className="!bg-slate-900 !border-border !fill-slate-400" />
          <MiniMap 
            nodeColor={(n) => n.data.risk > 70 ? '#ef4444' : '#1e293b'} 
            className="!bg-slate-900 !border-border"
            maskColor="rgba(0,0,0,0.5)"
          />
        </ReactFlow>

        <div className="absolute bottom-6 right-6 flex items-center gap-4">
          <div className="flex items-center gap-2 bg-danger/10 text-danger-neon px-4 py-2 rounded-xl border border-danger/20 text-[10px] font-black uppercase tracking-widest">
            Critical Path Highlighted
          </div>
        </div>
      </div>
    </div>
  );
};

export default FundFlowGraph;
