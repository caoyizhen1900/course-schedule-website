export interface Course {
  id: string;
  name: string;
  teacher: string;
  room: string;
  day: number; // 0-6, 0=Monday
  startTime: string; // HH:MM
  endTime: string; // HH:MM
  color: string;
}

export interface CourseSchedule {
  courses: Course[];
}

export interface TimeSlot {
  id: string;
  startTime: string;
  endTime: string;
}

export const defaultTimeSlots: TimeSlot[] = [
  { id: '1', startTime: '08:00', endTime: '08:45' },
  { id: '2', startTime: '08:55', endTime: '09:40' },
  { id: '3', startTime: '09:50', endTime: '10:35' },
  { id: '4', startTime: '10:45', endTime: '11:30' },
  { id: '5', startTime: '11:40', endTime: '12:25' },
  { id: '6', startTime: '14:00', endTime: '14:45' },
  { id: '7', startTime: '14:55', endTime: '15:40' },
  { id: '8', startTime: '15:50', endTime: '16:35' },
  { id: '9', startTime: '16:45', endTime: '17:30' },
  { id: '10', startTime: '17:40', endTime: '18:25' },
  { id: '11', startTime: '19:00', endTime: '19:45' },
  { id: '12', startTime: '19:55', endTime: '20:40' },
];

export const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export const defaultColors = [
  '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7',
  '#DDA0DD', '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E2'
];
