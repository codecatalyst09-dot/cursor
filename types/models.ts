export type UserRole = 'student' | 'teacher' | 'admin';

export type StudentUser = {
  id: string;
  name: string;
  email: string;
  className: string;
  photoUrl?: string;
  role: UserRole;
};

export type Homework = {
  id: string;
  subject: string;
  title: string;
  description: string;
  dueDateIso: string;
  submittedAtIso?: string;
  attachments?: string[]; // urls
  teacherId: string;
  status: 'pending' | 'submitted' | 'graded';
  grade?: string;
  feedback?: string;
};

export type FeeItem = {
  id: string;
  label: string;
  amount: number; // in smallest currency unit if needed
  dueDateIso?: string;
  status: 'paid' | 'pending' | 'overdue';
};

export type NoteMaterial = {
  id: string;
  subject: string;
  title: string;
  fileUrl: string; // pdf/image url
};

export type AttendanceEntry = {
  dateIso: string;
  present: boolean;
};

export type TimetableEntry = {
  id: string;
  day: 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat';
  subject: string;
  teacherName: string;
  startTime: string; // 09:00
  endTime: string;   // 09:45
  room?: string;
};

export type Announcement = {
  id: string;
  title: string;
  body: string;
  createdAtIso: string;
  audience: 'all' | 'class' | 'students';
};

export type SchoolEvent = {
  id: string;
  title: string;
  description: string;
  dateIso: string;
  venue?: string;
};

export type Teacher = {
  id: string;
  name: string;
  subject: string;
  photoUrl?: string;
  email?: string;
};

export type PaymentReceipt = {
  id: string;
  feeItemIds: string[];
  totalAmount: number;
  paidAtIso: string;
  method: 'card' | 'upi' | 'netbanking' | 'wallet';
  receiptUrl?: string;
};
