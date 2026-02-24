import React from 'react';
import { Pill, Package, AlertTriangle, ArrowRight, Search, Plus } from 'lucide-react';
import { Card, Button, Badge } from './ui';

const inventory = [
  { name: 'Amoxicillin 500mg', category: 'Antibiotic', stock: 450, status: 'In Stock', price: 12.50 },
  { name: 'Paracetamol 500mg', category: 'Analgesic', stock: 1200, status: 'In Stock', price: 5.00 },
  { name: 'Insulin Glargine', category: 'Antidiabetic', stock: 12, status: 'Low Stock', price: 85.00 },
  { name: 'Atorvastatin 20mg', category: 'Statin', stock: 0, status: 'Out of Stock', price: 22.00 },
];

export const Pharmacy = () => {
  return (
    <div className="space-y-6">
      <header className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Pharmacy Management</h2>
          <p className="text-slate-500">Inventory control and prescription dispensing.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">
            <Package size={18} />
            Inventory Report
          </Button>
          <Button variant="primary">
            <Plus size={18} />
            Add Stock
          </Button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-slate-900">Drug Inventory</h3>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input 
                type="text" 
                placeholder="Search inventory..." 
                className="pl-9 pr-4 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
              />
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left border-b border-slate-100">
                  <th className="pb-4 font-semibold text-slate-500 text-sm">Medication</th>
                  <th className="pb-4 font-semibold text-slate-500 text-sm">Category</th>
                  <th className="pb-4 font-semibold text-slate-500 text-sm">Stock</th>
                  <th className="pb-4 font-semibold text-slate-500 text-sm">Status</th>
                  <th className="pb-4 font-semibold text-slate-500 text-sm">Price</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {inventory.map((item, i) => (
                  <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                    <td className="py-4 font-medium text-slate-900">{item.name}</td>
                    <td className="py-4 text-slate-600 text-sm">{item.category}</td>
                    <td className="py-4 text-slate-600 text-sm">{item.stock} units</td>
                    <td className="py-4">
                      <Badge variant={item.status === 'In Stock' ? 'success' : item.status === 'Low Stock' ? 'warning' : 'error'}>
                        {item.status}
                      </Badge>
                    </td>
                    <td className="py-4 font-medium text-slate-900">${item.price.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <div className="space-y-6">
          <Card className="p-6 border-amber-200 bg-amber-50/30">
            <div className="flex items-center gap-2 text-amber-700 font-bold mb-4">
              <AlertTriangle size={20} />
              <h3>Low Stock Alerts</h3>
            </div>
            <div className="space-y-4">
              {[
                { name: 'Insulin Glargine', stock: 12, min: 50 },
                { name: 'Epinephrine Auto-injector', stock: 5, min: 20 },
              ].map((item, i) => (
                <div key={i} className="bg-white p-3 rounded-xl border border-amber-100 shadow-sm">
                  <p className="font-bold text-slate-900 text-sm">{item.name}</p>
                  <div className="flex justify-between items-center mt-2">
                    <span className="text-xs text-slate-500">Stock: {item.stock} / Min: {item.min}</span>
                    <button className="text-amber-600 text-xs font-bold flex items-center gap-1 hover:underline">
                      Reorder <ArrowRight size={12} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="font-bold text-slate-900 mb-4">Recent Dispensations</h3>
            <div className="space-y-4">
              {[
                { patient: 'John Doe', med: 'Amoxicillin', time: '10 mins ago' },
                { patient: 'Sarah Smith', med: 'Paracetamol', time: '25 mins ago' },
                { patient: 'Robert Brown', med: 'Metformin', time: '1 hour ago' },
              ].map((disp, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                    <Pill size={16} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">{disp.patient}</p>
                    <p className="text-xs text-slate-500">{disp.med} • {disp.time}</p>
                  </div>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-6 text-sm">View All History</Button>
          </Card>
        </div>
      </div>
    </div>
  );
};
