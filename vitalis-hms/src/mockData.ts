import { Patient, ClinicalNote, Prescription, Bill, Appointment } from './types';

export const MOCK_PATIENTS: Patient[] = [
  {
    id: 'P001',
    name: 'John Doe',
    dob: '1985-05-15',
    gender: 'Male',
    bloodType: 'O+',
    phone: '+1 555-0101',
    email: 'john.doe@example.com',
    address: '123 Maple St, Springfield',
    emergencyContact: 'Jane Doe (+1 555-0102)',
    insuranceProvider: 'Blue Cross',
    insuranceId: 'BC123456789'
  },
  {
    id: 'P002',
    name: 'Sarah Smith',
    dob: '1992-08-22',
    gender: 'Female',
    bloodType: 'A-',
    phone: '+1 555-0201',
    email: 'sarah.s@example.com',
    address: '456 Oak Ave, Metropolis',
    emergencyContact: 'Robert Smith (+1 555-0202)',
    insuranceProvider: 'Aetna',
    insuranceId: 'AE987654321'
  }
];

export const MOCK_NOTES: ClinicalNote[] = [
  {
    id: 'N001',
    patientId: 'P001',
    date: '2024-02-20',
    doctorName: 'Dr. Gregory House',
    department: 'Internal Medicine',
    chiefComplaint: 'Persistent cough and mild fever for 3 days.',
    diagnosis: 'Acute Bronchitis',
    treatmentPlan: 'Rest, hydration, and prescribed antibiotics.',
    vitals: {
      bp: '120/80',
      temp: '101.2 F',
      pulse: '82 bpm',
      weight: '75 kg'
    }
  }
];

export const MOCK_PRESCRIPTIONS: Prescription[] = [
  {
    id: 'RX001',
    patientId: 'P001',
    date: '2024-02-20',
    doctorName: 'Dr. Gregory House',
    medications: [
      { name: 'Amoxicillin', dosage: '500mg', frequency: 'Twice daily', duration: '7 days' },
      { name: 'Guaifenesin', dosage: '600mg', frequency: 'Every 12 hours', duration: '5 days' }
    ],
    status: 'Dispensed'
  }
];

export const MOCK_BILLS: Bill[] = [
  {
    id: 'B001',
    patientId: 'P001',
    date: '2024-02-20',
    items: [
      { description: 'Consultation Fee', amount: 150 },
      { description: 'Lab Tests (CBC)', amount: 85 },
      { description: 'Pharmacy (Amoxicillin)', amount: 45 }
    ],
    total: 280,
    status: 'Paid'
  }
];

export const MOCK_APPOINTMENTS: Appointment[] = [
  {
    id: 'A001',
    patientId: 'P001',
    patientName: 'John Doe',
    date: '2024-02-25',
    time: '10:30 AM',
    doctorName: 'Dr. Gregory House',
    department: 'Internal Medicine',
    status: 'Scheduled'
  },
  {
    id: 'A002',
    patientId: 'P002',
    patientName: 'Sarah Smith',
    date: '2024-02-25',
    time: '11:15 AM',
    doctorName: 'Dr. Lisa Cuddy',
    department: 'Endocrinology',
    status: 'Scheduled'
  }
];
