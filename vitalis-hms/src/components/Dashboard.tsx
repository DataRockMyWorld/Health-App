import React from 'react';
import { 
  Users, 
  Calendar, 
  TrendingUp, 
  AlertCircle,
  ArrowUpRight,
  ArrowDownRight,
  Clock
} from 'lucide-react';
import { Card, Badge } from './ui';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';

const data = [
  { name: 'Mon', visits: 45, revenue: 2400 },
  { name: 'Tue', visits: 52, revenue: 3100 },
  { name: 'Wed', visits: 38, revenue: 1800 },
  { name: 'Thu', visits: 65, revenue: 4200 },
  { name: 'Fri', visits: 48, revenue: 2900 },
  { name: 'Sat', visits: 24, revenue: 1200 },
  { name: 'Sun', visits: 18, revenue: 900 },
];

const StatCard = ({ title, value, change, icon: Icon, trend }: any) => (
  <Card className="p-6">
    <div className="flex justify-between items-start">
      <div>
        <p className="text-sm font-medium text-slate-500">{title}</p>
        <h3 className="text-2xl font-bold text-slate-900 mt-1">{value}</h3>
        <div className="flex items-center gap-1 mt-2">
          {trend === 'up' ? (
            <span className="text-emerald-600 flex items-center text-xs font-bold">
              <ArrowUpRight size={14} /> {change}
            </span>
          ) : (
            <span className="text-red-600 flex items-center text-xs font-bold">
              <ArrowDownRight size={14} /> {change}
            </span>
          )}
          <span className="text-slate-400 text-xs">vs last week</span>
        </div>
      </div>
      <div className="p-3 bg-slate-50 rounded-xl text-slate-600">
        <Icon size={24} />
      </div>
    </div>
  </Card>
);

export const Dashboard = () => {
  return (
    <div className="space-y-6">
      <header>
        <h2 className="text-2xl font-bold text-slate-900">Hospital Overview</h2>
        <p className="text-slate-500">Welcome back, Dr. Sarah. Here's what's happening today.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Patients" value="1,284" change="+12%" icon={Users} trend="up" />
        <StatCard title="Appointments" value="42" change="+5%" icon={Calendar} trend="up" />
        <StatCard title="Revenue" value="$12,450" change="-2%" icon={TrendingUp} trend="down" />
        <StatCard title="Critical Cases" value="3" change="0%" icon={AlertCircle} trend="up" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="font-bold text-slate-900 mb-6">Patient Visits (Weekly)</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  cursor={{ fill: '#f8fafc' }}
                />
                <Bar dataKey="visits" fill="#059669" radius={[4, 4, 0, 0]} barSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="font-bold text-slate-900 mb-6">Revenue Growth</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#059669" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#059669" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Area type="monotone" dataKey="revenue" stroke="#059669" fillOpacity={1} fill="url(#colorRev)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-slate-900">Recent Appointments</h3>
            <button className="text-emerald-600 text-sm font-bold hover:underline">View All</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left border-b border-slate-100">
                  <th className="pb-4 font-semibold text-slate-500 text-sm">Patient</th>
                  <th className="pb-4 font-semibold text-slate-500 text-sm">Doctor</th>
                  <th className="pb-4 font-semibold text-slate-500 text-sm">Time</th>
                  <th className="pb-4 font-semibold text-slate-500 text-sm">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {[
                  { name: 'John Doe', doctor: 'Dr. House', time: '10:30 AM', status: 'Confirmed' },
                  { name: 'Sarah Smith', doctor: 'Dr. Cuddy', time: '11:15 AM', status: 'Waiting' },
                  { name: 'Mike Ross', doctor: 'Dr. Wilson', time: '12:00 PM', status: 'Completed' },
                  { name: 'Rachel Zane', doctor: 'Dr. House', time: '02:30 PM', status: 'Confirmed' },
                ].map((apt, i) => (
                  <tr key={i} className="group hover:bg-slate-50/50 transition-colors">
                    <td className="py-4 font-medium text-slate-900">{apt.name}</td>
                    <td className="py-4 text-slate-600">{apt.doctor}</td>
                    <td className="py-4 text-slate-600">{apt.time}</td>
                    <td className="py-4">
                      <Badge variant={apt.status === 'Confirmed' ? 'info' : apt.status === 'Waiting' ? 'warning' : 'success'}>
                        {apt.status}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="font-bold text-slate-900 mb-6">Live Hospital Status</h3>
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-sm text-slate-600">OPD Queue</span>
              </div>
              <span className="font-bold text-slate-900">12 Patients</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-blue-500" />
                <span className="text-sm text-slate-600">IPD Occupancy</span>
              </div>
              <span className="font-bold text-slate-900">84%</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-amber-500" />
                <span className="text-sm text-slate-600">Emergency Beds</span>
              </div>
              <span className="font-bold text-slate-900">2 Available</span>
            </div>
            <div className="pt-4 border-t border-slate-100">
              <div className="flex items-center gap-2 text-slate-500 text-xs mb-3">
                <Clock size={14} />
                <span>Last updated: Just now</span>
              </div>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div className="bg-emerald-500 h-full w-[84%]" />
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};
