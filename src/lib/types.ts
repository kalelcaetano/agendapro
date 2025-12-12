// Tipos do sistema de agendamento profissional

export type UserRole = 'admin' | 'employee' | 'client';

export type AppointmentStatus = 'scheduled' | 'confirmed' | 'completed' | 'cancelled' | 'no_show';

export type PaymentStatus = 'pending' | 'paid' | 'refunded';

export type WeekDay = 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday';

export interface Establishment {
  id: string;
  name: string;
  email: string;
  phone?: string;
  address?: string;
  theme_color: string;
  created_at: string;
  updated_at: string;
}

export interface User {
  id: string;
  establishment_id: string;
  name: string;
  email: string;
  role: UserRole;
  phone?: string;
  avatar_url?: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Client {
  id: string;
  establishment_id: string;
  name: string;
  email?: string;
  phone: string;
  notes?: string;
  created_at: string;
  updated_at: string;
}

export interface Service {
  id: string;
  establishment_id: string;
  name: string;
  description?: string;
  duration_minutes: number;
  price: number;
  color: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Employee {
  id: string;
  user_id: string;
  establishment_id: string;
  work_hours_start: string;
  work_hours_end: string;
  work_days: WeekDay[];
  created_at: string;
  updated_at: string;
  user?: User;
  services?: Service[];
}

export interface Appointment {
  id: string;
  establishment_id: string;
  client_id: string;
  employee_id: string;
  service_id: string;
  appointment_date: string;
  start_time: string;
  end_time: string;
  status: AppointmentStatus;
  payment_status: PaymentStatus;
  payment_amount?: number;
  notes?: string;
  created_at: string;
  updated_at: string;
  client?: Client;
  employee?: Employee;
  service?: Service;
}

export interface TimeBlock {
  id: string;
  establishment_id: string;
  employee_id: string;
  block_date: string;
  start_time: string;
  end_time: string;
  reason?: string;
  created_at: string;
}

export interface DashboardStats {
  total_appointments_today: number;
  total_appointments_week: number;
  total_revenue_month: number;
  total_clients: number;
  pending_payments: number;
  upcoming_appointments: Appointment[];
}
