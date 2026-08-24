import React from 'react';
import { Building2, Globe, Users, Briefcase } from 'lucide-react';

export interface CompanyEntity {
  id: string;
  name: string;
  industry: string;
  open_roles_count?: number;
  tech_stack?: string[];
}

interface CompaniesViewProps {
  companies: CompanyEntity[];
}

export const CompaniesView: React.FC<CompaniesViewProps> = ({ companies }) => {
  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-100">Partner Companies</h2>
          <p className="text-xs text-slate-400">Hiring partners connected in the Cypher graph network</p>
        </div>
        <span className="px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 text-xs font-mono font-semibold">
          {companies.length} Organizations
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {companies.map((company) => (
          <div key={company.id} className="glass-card p-6 rounded-2xl border-slate-800 space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-blue-500/20 border border-blue-500/30 rounded-xl text-blue-300">
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-100">{company.name}</h3>
                <p className="text-xs text-slate-400">{company.industry}</p>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-slate-800">
              <span className="flex items-center gap-1.5">
                <Briefcase className="w-3.5 h-3.5 text-indigo-400" />
                {company.open_roles_count || 3} Active Openings
              </span>
              <span className="flex items-center gap-1 text-slate-500">
                <Globe className="w-3.5 h-3.5" /> Verified Entity
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};