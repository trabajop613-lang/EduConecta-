import { users, announcements as mockAnnouncements, assignments as mockAssignments, schedule, attendance as mockAttendance, subjects } from './mockData';
import { User, Role, Announcement, Assignment, ScheduleItem, AttendanceRecord } from '../types';
import { checkContentSafety } from './geminiService';


const simulateDelay = (ms: number) => new Promise(res => setTimeout(res, ms));

export const api = {
  login: async (username: string, role: Role, password?: string): Promise<User | null> => {
    await simulateDelay(500);
    // In a real app, you'd also check the password. For this demo, we ignore it.
    console.log(`Attempting login for ${username} with role ${role}. Password check is simulated.`);
    const user = users.find(u => u.username.toLowerCase() === username.toLowerCase() && u.role === role);
    return user || null;
  },

  getAnnouncements: async (): Promise<Announcement[]> => {
    await simulateDelay(300);
    return [...mockAnnouncements].sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
  },

  postAnnouncement: async (announcement: Omit<Announcement, 'id' | 'timestamp'>): Promise<{ success: boolean; message: string; announcement?: Announcement }> => {
    await simulateDelay(1000);
    
    const safetyCheck = await checkContentSafety(announcement.text);
    if (!safetyCheck.isSafe) {
      return { success: false, message: `Contenido no permitido: ${safetyCheck.reason}` };
    }

    const newAnnouncement: Announcement = {
      ...announcement,
      id: `ann${Date.now()}`,
      timestamp: new Date(),
    };
    mockAnnouncements.unshift(newAnnouncement);
    return { success: true, message: "Anuncio publicado.", announcement: newAnnouncement };
  },

  getAssignments: async (): Promise<Assignment[]> => {
    await simulateDelay(300);
    return [...mockAssignments].sort((a, b) => a.dueDate.getTime() - b.dueDate.getTime());
  },
  
  createTask: async (task: Omit<Assignment, 'id'>): Promise<Assignment> => {
    await simulateDelay(500);
    const newTask: Assignment = {
      ...task,
      id: `asg${Date.now()}`,
    };
    mockAssignments.push(newTask);
    return newTask;
  },

  getSchedule: async (): Promise<ScheduleItem[]> => {
      await simulateDelay(200);
      return schedule;
  },

  getAttendance: async (): Promise<AttendanceRecord[]> => {
      await simulateDelay(400);
      return [...mockAttendance];
  },

  getSubjects: async (): Promise<string[]> => {
      await simulateDelay(100);
      return subjects;
  },
  
  checkIn: async (studentId: string, studentName: string): Promise<AttendanceRecord | null> => {
    await simulateDelay(300);
    let record = mockAttendance.find(r => r.studentId === studentId);
    if (record) { // Student already in today's list
      if (!record.checkInTime) {
        record.checkInTime = new Date();
        record.status = 'present'; // Can add 'late' logic here
      }
    } else { // First time checking in today, add a new record
      record = {
        id: `att${Date.now()}`,
        studentId,
        studentName,
        checkInTime: new Date(),
        checkOutTime: null,
        status: 'present',
      };
      mockAttendance.push(record);
    }
    return record;
  },

  checkOut: async (studentId: string): Promise<AttendanceRecord | null> => {
    await simulateDelay(300);
    const record = mockAttendance.find(r => r.studentId === studentId && !!r.checkInTime);
    if (record && !record.checkOutTime) {
        record.checkOutTime = new Date();
        return record;
    }
    return null;
  }
};