// Sistema de autenticação local (simulado para desenvolvimento)
import { User } from './types';

const STORAGE_KEY = 'agendapro_session';
const USERS_STORAGE_KEY = 'agendapro_users';

export interface Session {
  user: User;
  establishment_id: string;
  token: string;
}

interface StoredUser {
  id: string;
  establishment_id: string;
  name: string;
  email: string;
  password: string; // Em produção, usar hash
  role: 'admin' | 'employee' | 'client';
  phone?: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

// Inicializar usuário demo
function initializeDemoUser(): void {
  if (typeof window === 'undefined') return;
  
  const users = getStoredUsers();
  const demoExists = users.some(u => u.email === 'admin@demo.com');
  
  if (!demoExists) {
    const demoUser: StoredUser = {
      id: '1',
      establishment_id: '1',
      name: 'Administrador Demo',
      email: 'admin@demo.com',
      password: 'demo123',
      role: 'admin',
      phone: '(11) 99999-9999',
      is_active: true,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    users.push(demoUser);
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
  }
}

// Obter usuários armazenados
function getStoredUsers(): StoredUser[] {
  if (typeof window === 'undefined') return [];
  
  const stored = localStorage.getItem(USERS_STORAGE_KEY);
  if (!stored) return [];
  
  try {
    return JSON.parse(stored);
  } catch {
    return [];
  }
}

// Registrar novo usuário
export function register(
  name: string,
  email: string,
  password: string,
  phone?: string,
  role: 'admin' | 'employee' | 'client' = 'admin'
): { success: boolean; message: string; session?: Session } {
  if (typeof window === 'undefined') {
    return { success: false, message: 'Erro ao registrar usuário' };
  }

  initializeDemoUser();
  
  const users = getStoredUsers();
  
  // Verificar se email já existe
  if (users.some(u => u.email === email)) {
    return { success: false, message: 'Este email já está cadastrado' };
  }
  
  // Criar novo usuário
  const newUser: StoredUser = {
    id: Date.now().toString(),
    establishment_id: Date.now().toString(),
    name,
    email,
    password, // Em produção, usar hash (bcrypt)
    role,
    phone,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  
  users.push(newUser);
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
  
  // Fazer login automático após cadastro
  const session: Session = {
    user: {
      id: newUser.id,
      establishment_id: newUser.establishment_id,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role,
      phone: newUser.phone,
      is_active: newUser.is_active,
      created_at: newUser.created_at,
      updated_at: newUser.updated_at,
    },
    establishment_id: newUser.establishment_id,
    token: 'token-' + Date.now(),
  };
  
  localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
  
  return { success: true, message: 'Cadastro realizado com sucesso!', session };
}

// Login
export function login(email: string, password: string): Session | null {
  if (typeof window === 'undefined') return null;
  
  initializeDemoUser();
  
  const users = getStoredUsers();
  const user = users.find(u => u.email === email && u.password === password);
  
  if (!user) {
    return null;
  }
  
  if (!user.is_active) {
    return null;
  }
  
  const session: Session = {
    user: {
      id: user.id,
      establishment_id: user.establishment_id,
      name: user.name,
      email: user.email,
      role: user.role,
      phone: user.phone,
      is_active: user.is_active,
      created_at: user.created_at,
      updated_at: user.updated_at,
    },
    establishment_id: user.establishment_id,
    token: 'token-' + Date.now(),
  };
  
  localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
  
  return session;
}

export function logout(): void {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(STORAGE_KEY);
  }
}

export function getSession(): Session | null {
  if (typeof window === 'undefined') return null;
  
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return null;
  
  try {
    return JSON.parse(stored);
  } catch {
    return null;
  }
}

export function isAuthenticated(): boolean {
  return getSession() !== null;
}
