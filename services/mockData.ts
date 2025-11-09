import { User, Role, Announcement, Assignment, ScheduleItem, AttendanceRecord } from '../types';

export const institutions = [
  { id: '1', name: 'Unidad Educativa Pío Tamayo' },
  { id: '2', name: 'Liceo Bolivariano Creación VII' },
];

export const users: User[] = [
  { id: 'admin1', username: 'admin', name: 'Admin General', role: Role.Admin, institution: 'Unidad Educativa Pío Tamayo' },
  { id: 'teacher1', username: 'Elsy', name: 'Elsy Rodriguez', role: Role.Teacher, institution: 'Unidad Educativa Pío Tamayo' },
  { id: 'teacher2', username: 'JuanPerez', name: 'Juan Perez', role: Role.Teacher, institution: 'Unidad Educativa Pío Tamayo' },
  { id: 'student1', username: 'MariaG', name: 'Maria Gonzalez', role: Role.Student, institution: 'Unidad Educativa Pío Tamayo' },
  { id: 'student2', username: 'PedroR', name: 'Pedro Ramirez', role: Role.Student, institution: 'Unidad Educativa Pío Tamayo' },
];

export let announcements: Announcement[] = [
  { id: 'ann1', author: 'Admin General', authorRole: Role.Admin, text: '¡Bienvenidos al nuevo año escolar 2024-2025! Estamos emocionados de empezar este nuevo ciclo con todos ustedes.', timestamp: new Date(Date.now() - 86400000) },
  { id: 'ann2', author: 'Elsy Rodriguez', authorRole: Role.Teacher, text: 'Recuerden que la reunión de padres y representantes es este viernes a las 8:00 am en el auditorio.', timestamp: new Date() },
];

export let assignments: Assignment[] = [
    { id: 'asg1', title: 'Ensayo de Historia', description: 'Escribir un ensayo de 500 palabras sobre la Batalla de Carabobo.', dueDate: new Date(Date.now() + 7 * 86400000), subject: 'Historia', teacher: 'Juan Perez' },
    { id: 'asg2', title: 'Ejercicios de Matemáticas', description: 'Resolver los problemas de la página 45 del libro de texto.', dueDate: new Date(Date.now() + 3 * 86400000), subject: 'Matemáticas', teacher: 'Elsy Rodriguez' },
];

export const schedule: ScheduleItem[] = [
    { id: 'sch1', time: '07:00 - 07:45', subject: 'Matemáticas', teacher: 'Elsy Rodriguez', location: 'Salón 1A' },
    { id: 'sch2', time: '07:45 - 08:30', subject: 'Historia', teacher: 'Juan Perez', location: 'Salón 1A' },
    { id: 'sch3', time: '08:30 - 09:15', subject: 'Castellano', teacher: 'Elsy Rodriguez', location: 'Salón 1A' },
];

export let attendance: AttendanceRecord[] = [
    { id: 'att1', studentId: 'student1', studentName: 'Maria Gonzalez', checkInTime: new Date(new Date().setHours(7, 1, 0)), checkOutTime: null, status: 'present' },
    { id: 'att2', studentId: 'student2', studentName: 'Pedro Ramirez', checkInTime: null, checkOutTime: null, status: 'absent' },
];

export const subjects = ['Matemáticas', 'Historia', 'Castellano', 'Ciencias', 'Deportes'];