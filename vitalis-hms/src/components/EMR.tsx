import React, { useState } from 'react';
import { Search, UserPlus, Filter, MoreVertical, FileText, History, Pill, CreditCard } from 'lucide-react';
import { Card, Button, Badge } from './ui';
import { MOCK_PATIENTS, MOCK_NOTES, MOCK_PRESCRIPTIONS, MOCK_BILLS } from '../mockData';
import { AIAssistant } from './AIAssistant';

export const EMR = () => {
  const [selectedPatient, setSelectedPatient] = useState(MOCK_PATIENTS[0]);
  const [activeTab, setActiveTab] = useState<'notes' | 'prescriptions' | 'billing' | 'history'>('notes');

  const patientNotes = MOCK_NOTES.filter(n => n.patientId === selectedPatient.id);
  const patientPrescriptions = MOCK_PRESCRIPTIONS.filter(p => p.patientId === selectedPatient.id);
  const patientBills = MOCK_BILLS.filter(b => b.patientId === selectedPatient.id);

  return (
    <div className="space-y-6">
      <header className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Electronic Medical Records</h2>
          <p className="text-slate-500">Manage patient history and clinical data.</p>
        </div>
        <div className="flex gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search patients..." 
              className="pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 w-64"
            />
          </div>
          <Button variant="primary">
            <UserPlus size={18} />
            New Patient
          </Button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Patient Sidebar */}
        <div className="lg:col-span-1 space-y-4">
          <Card className="p-4">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Select Patient</h3>
            <div className="space-y-2">
              {MOCK_PATIENTS.map(p => (
                <button
                  key={p.id}
                  onClick={() => setSelectedPatient(p)}
                  className={`w-full text-left p-3 rounded-xl transition-all ${
                    selectedPatient.id === p.id 
                      ? 'bg-emerald-50 border-emerald-100 border text-emerald-700 shadow-sm' 
                      : 'hover:bg-slate-50 text-slate-600'
                  }`}
                >
                  <p className="font-bold text-sm">{p.name}</p>
                  <p className="text-xs opacity-70">{p.id} • {p.gender}</p>
                </button>
              ))}
            </div>
          </Card>

          <Card className="p-4 bg-slate-900 text-white border-none">
            <div className="flex justify-between items-start mb-4">
              <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center text-xl font-bold">
                {selectedPatient.name.charAt(0)}
              </div>
              <Badge variant="success">Active</Badge>
            </div>
            <h3 className="text-lg font-bold">{selectedPatient.name}</h3>
            <p className="text-slate-400 text-sm mb-4">{selectedPatient.id}</p>
            
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-400">DOB</span>
                <span>{selectedPatient.dob}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Blood Group</span>
                <span className="text-emerald-400 font-bold">{selectedPatient.bloodType}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Insurance</span>
                <span>{selectedPatient.insuranceProvider}</span>
              </div>
            </div>
          </Card>
        </div>

        {/* Main EMR Content */}
        <div className="lg:col-span-3 space-y-6">
          <AIAssistant patientData={{ patient: selectedPatient, notes: patientNotes, prescriptions: patientPrescriptions }} />

          <Card>
            <div className="flex border-b border-slate-100">
              {[
                { id: 'notes', label: 'Clinical Notes', icon: FileText },
                { id: 'prescriptions', label: 'Prescriptions', icon: Pill },
                { id: 'billing', label: 'Billing', icon: CreditCard },
                { id: 'history', label: 'History', icon: History },
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center gap-2 px-6 py-4 text-sm font-medium transition-all border-b-2 ${
                    activeTab === tab.id 
                      ? 'border-emerald-600 text-emerald-600' 
                      : 'border-transparent text-slate-500 hover:text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <tab.icon size={16} />
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="p-6">
              {activeTab === 'notes' && (
                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <h4 className="font-bold text-slate-900">Recent Clinical Notes</h4>
                    <Button variant="outline" size="sm">Add Note</Button>
                  </div>
                  {patientNotes.map(note => (
                    <div key={note.id} className="p-4 rounded-2xl border border-slate-100 bg-slate-50/50">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <p className="font-bold text-slate-900">{note.doctorName}</p>
                          <p className="text-xs text-slate-500">{note.department} • {note.date}</p>
                        </div>
                        <Badge variant="info">OPD Visit</Badge>
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                        {Object.entries(note.vitals).map(([key, val]) => (
                          <div key={key} className="bg-white p-2 rounded-xl border border-slate-100 text-center">
                            <p className="text-[10px] uppercase text-slate-400 font-bold">{key}</p>
                            <p className="font-bold text-slate-900">{val}</p>
                          </div>
                        ))}
                      </div>
                      <div className="space-y-3">
                        <div>
                          <p className="text-xs font-bold text-slate-400 uppercase mb-1">Chief Complaint</p>
                          <p className="text-sm text-slate-700">{note.chiefComplaint}</p>
                        </div>
                        <div>
                          <p className="text-xs font-bold text-slate-400 uppercase mb-1">Diagnosis</p>
                          <p className="text-sm text-slate-700 font-medium">{note.diagnosis}</p>
                        </div>
                        <div>
                          <p className="text-xs font-bold text-slate-400 uppercase mb-1">Treatment Plan</p>
                          <p className="text-sm text-slate-700">{note.treatmentPlan}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'prescriptions' && (
                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <h4 className="font-bold text-slate-900">Active Prescriptions</h4>
                    <Button variant="outline" size="sm">New Prescription</Button>
                  </div>
                  {patientPrescriptions.map(rx => (
                    <div key={rx.id} className="border border-slate-100 rounded-2xl overflow-hidden">
                      <div className="bg-slate-50 p-4 flex justify-between items-center border-b border-slate-100">
                        <div>
                          <p className="font-bold text-slate-900">RX: {rx.id}</p>
                          <p className="text-xs text-slate-500">Prescribed by {rx.doctorName} on {rx.date}</p>
                        </div>
                        <Badge variant={rx.status === 'Dispensed' ? 'success' : 'warning'}>{rx.status}</Badge>
                      </div>
                      <div className="p-4">
                        <table className="w-full text-sm">
                          <thead>
                            <tr className="text-left text-slate-400">
                              <th className="pb-2 font-medium">Medication</th>
                              <th className="pb-2 font-medium">Dosage</th>
                              <th className="pb-2 font-medium">Frequency</th>
                              <th className="pb-2 font-medium">Duration</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-50">
                            {rx.medications.map((med, i) => (
                              <tr key={i}>
                                <td className="py-3 font-medium text-slate-900">{med.name}</td>
                                <td className="py-3 text-slate-600">{med.dosage}</td>
                                <td className="py-3 text-slate-600">{med.frequency}</td>
                                <td className="py-3 text-slate-600">{med.duration}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'billing' && (
                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <h4 className="font-bold text-slate-900">Billing History</h4>
                    <Button variant="outline" size="sm">Generate Invoice</Button>
                  </div>
                  {patientBills.map(bill => (
                    <div key={bill.id} className="p-4 border border-slate-100 rounded-2xl">
                      <div className="flex justify-between items-center mb-4">
                        <div>
                          <p className="font-bold text-slate-900">Invoice #{bill.id}</p>
                          <p className="text-xs text-slate-500">{bill.date}</p>
                        </div>
                        <Badge variant={bill.status === 'Paid' ? 'success' : 'error'}>{bill.status}</Badge>
                      </div>
                      <div className="space-y-2 mb-4">
                        {bill.items.map((item, i) => (
                          <div key={i} className="flex justify-between text-sm">
                            <span className="text-slate-600">{item.description}</span>
                            <span className="font-medium text-slate-900">${item.amount.toFixed(2)}</span>
                          </div>
                        ))}
                      </div>
                      <div className="pt-3 border-t border-slate-100 flex justify-between items-center">
                        <span className="font-bold text-slate-900">Total Amount</span>
                        <span className="text-lg font-bold text-emerald-600">${bill.total.toFixed(2)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
