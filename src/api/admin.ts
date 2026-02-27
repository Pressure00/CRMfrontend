import { apiClient } from './client';
import type { PartnerCompany } from './partners';
import type { Employee } from './employees';
import type { User } from '../types/auth';

export interface AdminStats {
    totalCompanies: number;
    totalUsers: number;
    activeDeclarations: number;
    activeCertificates: number;
    systemRevenue: number;
}

export const adminApi = {
    // Admin Login Flow
    requestLoginCode: async (telegramHandle: string) => {
        const response = await apiClient.post('/admin/login/request', { telegramHandle });
        return response.data;
    },

    verifyLoginCode: async (telegramHandle: string, code: string) => {
        const response = await apiClient.post<{ user: User, token: string }>('/admin/login/verify', { telegramHandle, code });
        return response.data;
    },

    // Dashboard Stats
    getDashboardStats: async () => {
        const response = await apiClient.get<AdminStats>('/admin/stats');
        return response.data;
    },

    // Global Companies Management
    getCompanies: async () => {
        const response = await apiClient.get<PartnerCompany[]>('/admin/companies');
        return response.data;
    },

    toggleCompanyBlock: async (companyId: string, isBlocked: boolean) => {
        const response = await apiClient.patch(`/admin/companies/${companyId}/block`, { isBlocked });
        return response.data;
    },

    deleteCompany: async (companyId: string) => {
        const response = await apiClient.delete(`/admin/companies/${companyId}`);
        return response.data;
    },

    // Global Users Management
    getUsers: async () => {
        const response = await apiClient.get<Employee[]>('/admin/users');
        return response.data;
    },

    toggleUserBlock: async (userId: string, isBlocked: boolean) => {
        const response = await apiClient.patch(`/admin/users/${userId}/block`, { isBlocked });
        return response.data;
    }
};
