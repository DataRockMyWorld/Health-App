import React, { useState } from 'react';
import { UserPlus, Search, Shield, Phone, MapPin, Heart, CreditCard } from 'lucide-react';
import { Card, Button } from './ui';

export const Registration = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    dob: '',
    gender: '',
    bloodGroup: '',
    phone: '',
    email: '',
    address: '',
    emergencyContact: '',
    insuranceProvider: '',
    insuranceId: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Registration Data:', formData);
    alert('Patient Registered Successfully!');
  };

  return (
    <div className="space-y-6">
      <header>
        <h2 className="text-2xl font-bold text-slate-900">Patient Registration</h2>
        <p className="text-slate-500">Onboard new patients into the hospital system.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card className="p-8">
            <form onSubmit={handleSubmit} className="space-y-8">
              <section>
                <div className="flex items-center gap-2 text-slate-900 font-bold mb-6 pb-2 border-b border-slate-100">
                  <UserPlus size={20} className="text-emerald-600" />
                  <h3>Personal Information</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">First Name</label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                      placeholder="John"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Last Name</label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                      placeholder="Doe"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Date of Birth</label>
                    <input 
                      type="date" 
                      className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Gender</label>
                    <select className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20">
                      <option value="">Select Gender</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>
              </section>

              <section>
                <div className="flex items-center gap-2 text-slate-900 font-bold mb-6 pb-2 border-b border-slate-100">
                  <Phone size={20} className="text-emerald-600" />
                  <h3>Contact Details</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Phone Number</label>
                    <input 
                      type="tel" 
                      className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                      placeholder="+1 (555) 000-0000"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Email Address</label>
                    <input 
                      type="email" 
                      className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                      placeholder="john.doe@example.com"
                    />
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <label className="text-sm font-medium text-slate-700">Residential Address</label>
                    <textarea 
                      className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 min-h-[100px]"
                      placeholder="123 Health St, Medical District..."
                    />
                  </div>
                </div>
              </section>

              <section>
                <div className="flex items-center gap-2 text-slate-900 font-bold mb-6 pb-2 border-b border-slate-100">
                  <Shield size={20} className="text-emerald-600" />
                  <h3>Insurance & Medical</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Insurance Provider</label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                      placeholder="Blue Cross / Aetna"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Policy Number</label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                      placeholder="POL-12345678"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Blood Group</label>
                    <select className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20">
                      <option value="">Select Blood Group</option>
                      <option value="A+">A+</option>
                      <option value="A-">A-</option>
                      <option value="B+">B+</option>
                      <option value="B-">B-</option>
                      <option value="O+">O+</option>
                      <option value="O-">O-</option>
                      <option value="AB+">AB+</option>
                      <option value="AB-">AB-</option>
                    </select>
                  </div>
                </div>
              </section>

              <div className="flex justify-end gap-4 pt-6">
                <Button variant="outline" type="button">Cancel</Button>
                <Button variant="primary" type="submit" className="px-8">Register Patient</Button>
              </div>
            </form>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="p-6 bg-emerald-600 text-white border-none">
            <h3 className="font-bold text-lg mb-4">Registration Tips</h3>
            <ul className="space-y-4 text-sm text-emerald-50">
              <li className="flex gap-3">
                <div className="w-5 h-5 rounded-full bg-emerald-500 flex-shrink-0 flex items-center justify-center text-[10px] font-bold">1</div>
                <p>Ensure the patient's ID is verified against a government-issued document.</p>
              </li>
              <li className="flex gap-3">
                <div className="w-5 h-5 rounded-full bg-emerald-500 flex-shrink-0 flex items-center justify-center text-[10px] font-bold">2</div>
                <p>Double-check insurance policy numbers to avoid billing delays.</p>
              </li>
              <li className="flex gap-3">
                <div className="w-5 h-5 rounded-full bg-emerald-500 flex-shrink-0 flex items-center justify-center text-[10px] font-bold">3</div>
                <p>Emergency contact information is mandatory for all inpatient admissions.</p>
              </li>
            </ul>
          </Card>

          <Card className="p-6">
            <h3 className="font-bold text-slate-900 mb-4">Recent Registrations</h3>
            <div className="space-y-4">
              {[
                { name: 'Alice Johnson', time: '12 mins ago', id: 'P-9821' },
                { name: 'Bob Smith', time: '45 mins ago', id: 'P-9820' },
                { name: 'Charlie Davis', time: '2 hours ago', id: 'P-9819' },
              ].map((reg, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 font-bold">
                      {reg.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900">{reg.name}</p>
                      <p className="text-xs text-slate-500">{reg.id}</p>
                    </div>
                  </div>
                  <span className="text-[10px] text-slate-400 font-bold uppercase">{reg.time}</span>
                </div>
              ))}
            </div>
            <Button variant="ghost" className="w-full mt-6 text-sm">View All</Button>
          </Card>
        </div>
      </div>
    </div>
  );
};
