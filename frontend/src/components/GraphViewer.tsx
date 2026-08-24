import React, { useState } from 'react';
import { GraphNetworkPayload } from '../types';

interface GraphViewerProps {
  data: GraphNetworkPayload | null;
}

export const GraphViewer: React.FC<GraphViewerProps> = ({ data }) => {
  const [selectedType, setSelectedType] = useState<string>('ALL');

  if (!data || !data.nodes.length) {
    return (
      <div className="p-8 text-center text-slate-500 bg-slate-900/50 rounded-2xl border border-slate-800">
        No graph database entities available to visualize.
      </div>
    );
  }

  const filteredNodes = selectedType === 'ALL' 
    ? data.nodes 
    : data.nodes.filter(n => n.type === selectedType);

  const nodeColor = (type: string) => {
    switch (type) {
      case 'Student': return '#6366f1'; // Indigo
      case 'Skill': return '#10b981';   // Emerald
      case 'Job': return '#f59e0b';     // Amber
      case 'Company': return '#3b82f6'; // Blue
      case 'Course': return '#ec4899';  // Pink
      default: return '#94a3b8';
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
        <div>
          <h3 className="text-sm font-bold text-slate-100">Live Graph Network Topology</h3>
          <p className="text-xs text-slate-400">Entities and multi-hop relationships extracted from CognoDB</p>
        </div>
        
        <div className="flex space-x-2">
          {['ALL', 'Student', 'Skill', 'Job', 'Company', 'Course'].map(type => (
            <button
              key={type}
              onClick={() => setSelectedType(type)}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${
                selectedType === type
                  ? 'bg-slate-700 text-white border border-slate-600'
                  : 'bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      <div className="relative w-full h-80 bg-slate-950 rounded-xl overflow-hidden border border-slate-800/80 flex items-center justify-center">
        <svg className="w-full h-full" viewBox="0 0 800 400">
          <defs>
            <marker id="arrow" viewBox="0 0 10 10" refX="15" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#475569" />
            </marker>
          </defs>

          {/* Render Connections */}
          {data.relationships.map((rel, idx) => {
            const sourceIndex = data.nodes.findIndex(n => n.key === rel.source);
            const targetIndex = data.nodes.findIndex(n => n.key === rel.target);
            if (sourceIndex === -1 || targetIndex === -1) return null;

            const x1 = 100 + (sourceIndex % 6) * 120;
            const y1 = 80 + Math.floor(sourceIndex / 6) * 110;
            const x2 = 100 + (targetIndex % 6) * 120;
            const y2 = 80 + Math.floor(targetIndex / 6) * 110;

            return (
              <line
                key={idx}
                x1={x1} y1={y1}
                x2={x2} y2={y2}
                stroke="#334155"
                strokeWidth="1.5"
                markerEnd="url(#arrow)"
                strokeDasharray="4 2"
              />
            );
          })}

          {/* Render Graph Nodes */}
          {filteredNodes.map((node, idx) => {
            const cx = 100 + (idx % 6) * 120;
            const cy = 80 + Math.floor(idx / 6) * 110;
            const color = nodeColor(node.type);

            return (
              <g key={node.key} className="cursor-pointer group">
                <circle
                  cx={cx} cy={cy} r="22"
                  fill={color}
                  fillOpacity="0.15"
                  stroke={color}
                  strokeWidth="2"
                  className="transition-all group-hover:r-26"
                />
                <circle cx={cx} cy={cy} r="6" fill={color} />
                <text
                  x={cx} y={cy + 36}
                  fill="#cbd5e1"
                  fontSize="11"
                  fontWeight="600"
                  textAnchor="middle"
                >
                  {node.label}
                </text>
                <text
                  x={cx} y={cy + 48}
                  fill="#64748b"
                  fontSize="9"
                  textAnchor="middle"
                >
                  :{node.type}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
};