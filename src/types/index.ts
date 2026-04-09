export type { Database } from './database'

export interface Student {
  id: string
  name: string
  studentNumber: string
  grade: number
  classNumber: number
  gender: 'male' | 'female'
  birthDate?: string
  phone?: string
  parentPhone?: string
  address?: string
  notes?: string
  createdAt: string
  updatedAt: string
}

export interface AttendanceRecord {
  id: string
  studentId: string
  date: string
  status: 'present' | 'absent' | 'late' | 'early_leave' | 'approved_absent'
  reason?: string
  createdAt: string
}

export interface Schedule {
  id: string
  dayOfWeek: number
  period: number
  subject: string
  teacherId: string
  classroom?: string
}

export interface SeatingArrangement {
  id: string
  studentId: string
  rowNumber: number
  columnNumber: number
  effectiveDate: string
}

export interface CounselingRecord {
  id: string
  studentId: string
  teacherId: string
  counselingDate: string
  type: 'academic' | 'career' | 'personal' | 'family' | 'other'
  content: string
  followUp?: string
  isConfidential: boolean
  createdAt: string
  updatedAt: string
}

export interface Task {
  id: string
  teacherId: string
  title: string
  description?: string
  dueDate?: string
  priority: 'low' | 'medium' | 'high' | 'urgent'
  status: 'todo' | 'in_progress' | 'done' | 'cancelled'
  category?: string
  createdAt: string
  updatedAt: string
}
