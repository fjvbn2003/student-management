export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      students: {
        Row: {
          id: string
          name: string
          student_number: string
          grade: number
          class_number: number
          gender: 'male' | 'female'
          birth_date: string | null
          phone: string | null
          parent_phone: string | null
          address: string | null
          notes: string | null
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['students']['Row'], 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['students']['Insert']>
      }
      attendance: {
        Row: {
          id: string
          student_id: string
          date: string
          status: 'present' | 'absent' | 'late' | 'early_leave' | 'approved_absent'
          reason: string | null
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['attendance']['Row'], 'id' | 'created_at'>
        Update: Partial<Database['public']['Tables']['attendance']['Insert']>
      }
      schedules: {
        Row: {
          id: string
          day_of_week: number
          period: number
          subject: string
          teacher_id: string
          classroom: string | null
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['schedules']['Row'], 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['schedules']['Insert']>
      }
      seating: {
        Row: {
          id: string
          student_id: string
          row_number: number
          column_number: number
          effective_date: string
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['seating']['Row'], 'id' | 'created_at'>
        Update: Partial<Database['public']['Tables']['seating']['Insert']>
      }
      counseling: {
        Row: {
          id: string
          student_id: string
          teacher_id: string
          counseling_date: string
          type: 'academic' | 'career' | 'personal' | 'family' | 'other'
          content: string
          follow_up: string | null
          is_confidential: boolean
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['counseling']['Row'], 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['counseling']['Insert']>
      }
      tasks: {
        Row: {
          id: string
          teacher_id: string
          title: string
          description: string | null
          due_date: string | null
          priority: 'low' | 'medium' | 'high' | 'urgent'
          status: 'todo' | 'in_progress' | 'done' | 'cancelled'
          category: string | null
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['tasks']['Row'], 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['tasks']['Insert']>
      }
    }
    Views: Record<string, never>
    Functions: Record<string, never>
    Enums: Record<string, never>
  }
}
