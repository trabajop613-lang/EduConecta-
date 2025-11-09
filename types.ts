export enum Role {
  Admin = 'admin',
  Teacher = 'teacher',
  Student = 'student'
}

export interface User {
  id: string;
  username: string;
  name: string;
  role: Role;
  institution: string;
}

export interface Announcement {
  id: string;
  author: string;
  authorRole: Role;
  text: string;
  imageUrl?: string;
  timestamp: Date;
}

export interface Assignment {
  id: string;
  title: string;
  description: string;
  dueDate: Date;
  subject: string;
  teacher: string;
}

export interface AttendanceRecord {
  id: string;
  studentId: string;
  studentName: string;
  checkInTime: Date | null;
  checkOutTime: Date | null;
  status: 'present' | 'absent' | 'late';
}

export interface ScheduleItem {
  id: string;
  time: string;
  subject: string;
  teacher: string;
  location: string;
}