export type Role = 'admin' | 'director' | 'senior' | 'declarant' | 'certification';

export interface User {
    id: string;
    fullName: string;
    email: string;
    phone: string;
    activityType: 'declarant' | 'certification';
    role: Role;
    companyId?: string;
    avatarUrl?: string;
}

export interface AuthState {
    user: User | null;
    isAuthenticated: boolean;
    login: (userData: User) => void;
    logout: () => void;
}
