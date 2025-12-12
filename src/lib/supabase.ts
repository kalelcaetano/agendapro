import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Types para o banco de dados
export type Database = {
  establishments: {
    id: string;
    name: string;
    email: string;
    phone?: string;
    address?: string;
    theme_color: string;
    created_at: string;
    updated_at: string;
  };
  users: {
    id: string;
    establishment_id: string;
    email: string;
    password_hash: string;
    full_name: string;
    role: 'admin' | 'employee' | 'client';
    phone?: string;
    avatar_url?: string;
    is_active: boolean;
    created_at: string;
    updated_at: string;
  };
  clients: {
    id: string;
    establishment_id: string;
    full_name: string;
    email?: string;
    phone: string;
    notes?: string;
    created_at: string;
    updated_at: string;
  };
  services: {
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
  };
  employees: {
    id: string;
    user_id: string;
    establishment_id: string;
    work_start_time: string;
    work_end_time: string;
    work_days: number[];
    created_at: string;
    updated_at: string;
  };
  employee_services: {
    id: string;
    employee_id: string;
    service_id: string;
    created_at: string;
  };
  appointments: {
    id: string;
    establishment_id: string;
    client_id: string;
    employee_id: string;
    service_id: string;
    appointment_date: string;
    start_time: string;
    end_time: string;
    status: 'scheduled' | 'confirmed' | 'completed' | 'cancelled' | 'no_show';
    payment_status: 'pending' | 'paid' | 'refunded';
    payment_amount?: number;
    notes?: string;
    is_blocked: boolean;
    created_at: string;
    updated_at: string;
  };
  notifications: {
    id: string;
    appointment_id: string;
    type: 'confirmation' | 'reminder' | 'cancellation' | 'change';
    channel: 'email' | 'whatsapp' | 'sms';
    recipient: string;
    message: string;
    sent_at?: string;
    status: 'pending' | 'sent' | 'failed';
    created_at: string;
  };
};
