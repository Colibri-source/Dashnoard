import { create } from 'zustand';

export type UserRole = 'OWNER' | 'AGENT';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  tenantId: string;
  avatarUrl?: string;
}

export interface Tenant {
  id: string;
  name: string;
  timezone: string;
}

interface AuthState {
  user: User | null;
  tenant: Tenant | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
}

// Mock users for demo
const mockUsers: Record<string, { password: string; user: User; tenant: Tenant }> = {
  'owner@demo.com': {
    password: 'demo123',
    user: {
      id: 'user-1',
      email: 'owner@demo.com',
      name: 'Sarah Johnson',
      role: 'OWNER',
      tenantId: 'tenant-1',
      avatarUrl: undefined,
    },
    tenant: {
      id: 'tenant-1',
      name: 'Acme Corp',
      timezone: 'America/New_York',
    },
  },
  'agent@demo.com': {
    password: 'demo123',
    user: {
      id: 'user-2',
      email: 'agent@demo.com',
      name: 'Mike Chen',
      role: 'AGENT',
      tenantId: 'tenant-1',
      avatarUrl: undefined,
    },
    tenant: {
      id: 'tenant-1',
      name: 'Acme Corp',
      timezone: 'America/New_York',
    },
  },
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  tenant: null,
  isAuthenticated: false,

  login: async (email: string, password: string) => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    const account = mockUsers[email.toLowerCase()];
    if (account && account.password === password) {
      set({
        user: account.user,
        tenant: account.tenant,
        isAuthenticated: true,
      });
      return true;
    }
    return false;
  },

  logout: () => {
    set({
      user: null,
      tenant: null,
      isAuthenticated: false,
    });
  },
}));
