import type { Announcement, AttendanceEntry, FeeItem, Homework, NoteMaterial, SchoolEvent, Teacher, TimetableEntry } from '../types/models';

export const mockHomework: Homework[] = [
  { id: 'h1', subject: 'Math', title: 'Algebra Sheet', description: 'Solve problems 1-10', dueDateIso: '2025-10-24', teacherId: 't1', status: 'pending' },
  { id: 'h2', subject: 'Science', title: 'Lab Report', description: 'Write on density experiment', dueDateIso: '2025-10-26', teacherId: 't2', status: 'submitted', submittedAtIso: '2025-10-20T10:00:00Z' },
];

export const mockFees: FeeItem[] = [
  { id: 'f1', label: 'Tuition Q4', amount: 20000, status: 'pending', dueDateIso: '2025-10-31' },
  { id: 'f2', label: 'Library Fine', amount: 1000, status: 'paid', dueDateIso: '2025-09-20' },
];

export const mockNotes: NoteMaterial[] = [
  { id: 'n1', subject: 'Math', title: 'Trigonometry Basics', fileUrl: '#' },
  { id: 'n2', subject: 'Science', title: 'Periodic Table', fileUrl: '#' },
];

export const mockAttendance: AttendanceEntry[] = [
  { dateIso: '2025-10-01', present: true },
  { dateIso: '2025-10-02', present: false },
  { dateIso: '2025-10-03', present: true },
];

export const mockTimetable: TimetableEntry[] = [
  { id: 'tt1', day: 'Mon', subject: 'Math', teacherName: 'Mr. Smith', startTime: '09:00', endTime: '09:45' },
  { id: 'tt2', day: 'Mon', subject: 'Science', teacherName: 'Ms. Clark', startTime: '10:00', endTime: '10:45' },
];

export const mockAnnouncements: Announcement[] = [
  { id: 'a1', title: 'Sports Day', body: 'Practice starts next week', createdAtIso: '2025-10-18T08:00:00Z', audience: 'all' },
  { id: 'a2', title: 'Exam Notice', body: 'Mid-terms from Nov 10', createdAtIso: '2025-10-22T10:00:00Z', audience: 'students' },
];

export const mockEvents: SchoolEvent[] = [
  { id: 'e1', title: 'Science Fair', description: 'Showcase your projects', dateIso: '2025-11-05', venue: 'Auditorium' },
  { id: 'e2', title: 'Art Exhibition', description: 'Art by students', dateIso: '2025-12-01', venue: 'Hall B' },
];

export const mockTeachers: Teacher[] = [
  { id: 't1', name: 'Mr. Smith', subject: 'Math', email: 'smith@school.edu' },
  { id: 't2', name: 'Ms. Clark', subject: 'Science', email: 'clark@school.edu' },
];
