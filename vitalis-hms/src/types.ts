export interface Patient {
  id: string;
  name: string;
  dob: string;
  gender: 'Male' | 'Female' | 'Other';
  bloodType: string;
  phone: string;
  email: string;
  address: string;
  emergencyContact: string;
  insuranceProvider?: string;
  insuranceId?: string;
}

export interface ClinicalNote {
  id: string;
  patientId: string;
  date: string;
  doctorName: string;
  department: string;
  chiefComplaint: string;
  diagnosis: string;
  treatmentPlan: string;
  vitals: {
    bp: string;
    temp: string;
    pulse: string;
    weight: string;
  };
}

export interface Prescription {
  id: string;
  patientId: string;
  date: string;
  doctorName: string;
  medications: {
    name: string;
    dosage: string;
    frequency: string;
    duration: string;
  }[];
  status: 'Pending' | 'Dispensed';
}

export interface Bill {
  id: string;
  patientId: string;
  date: string;
  items: {
    description: string;
    amount: number;
  }[];
  total: number;
  status: 'Paid' | 'Unpaid' | 'Partial';
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  date: string;
  time: string;
  doctorName: string;
  department: string;
  status: 'Scheduled' | 'Completed' | 'Cancelled';
}
