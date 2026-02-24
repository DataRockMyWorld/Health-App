import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  FileText, 
  CreditCard, 
  Pill, 
  Calendar, 
  Stethoscope, 
  Settings,
  LogOut,
  Activity
} from 'lucide-react';
import { cn } from './ui';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
  { icon: Users, label: 'Registration', path: '/registration' },
  { icon: Stethoscope, label: 'Outpatient', path: '/opd' },
  { icon: Activity, label: 'Inpatient', path: '/ipd' },
  { icon: FileText, label: 'EMR', path: '/emr' },
  { icon: Pill, label: 'Pharmacy', path: '/pharmacy' },
  { icon: CreditCard, label: 'Billing', path: '/billing' },
  { icon: Calendar, label: 'Appointments', path: '/appointments' },
];

export const Sidebar = () => {
  return (
    <aside className="w-64 bg-white border-r border-slate-200 flex flex-col h-screen sticky top-0">
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-emerald-200">
          <Activity size={24} />
        </div>
        <div>
          <h1 className="font-bold text-slate-900 leading-none">Vitalis</h1>
          <p className="text-xs text-slate-500 mt-1">Health System</p>
        </div>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => cn(
              "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all group",
              isActive 
                ? "bg-emerald-50 text-emerald-700 font-medium" 
                : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            )}
          >
            <item.icon size={20} className={cn(
              "transition-colors",
              "group-hover:text-emerald-600"
            )} />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-100">
        <button className="flex items-center gap-3 px-3 py-2.5 w-full rounded-xl text-slate-600 hover:bg-red-50 hover:text-red-600 transition-all">
          <LogOut size={20} />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
};
