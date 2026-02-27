import { apiClient } from './client';
import type { Role } from '../types/auth';

export interface Employee {
    id: string;
    fullName: string;
    email: string;
    phone: string;
    role: Role;
    activityType: 'declarant' | 'certification';
    isBlocked: boolean;
    companyId: string;
    createdAt: string;
    lastLoginAt?: string;
}

export interface ReassignDataPayload {
    fromEmployeeId: string;
    toEmployeeId: string;
    transferDeclarations?: boolean;
    transferTasks?: boolean;
    transferClients?: boolean;
}

export const employeesApi = {
    getAll: async () => {
        const response = await apiClient.get<Employee[]>('/employees');
        return response.data;
    },

    getById: async (id: string) => {
        const response = await apiClient.get<Employee>(`/employees/${id}`);
        return response.data;
    },

    // Invite/create a new employee under this company
    invite: async (data: { fullName: string, email: string, role: Role, phone: string }) => {
        const response = await apiClient.post<Employee>('/employees/invite', data);
        return response.data;
    },

    // Block or unblock an employee
    toggleBlock: async (id: string, isBlocked: boolean) => {
        const response = await apiClient.patch<Employee>(`/employees/${id}/block`, { isBlocked });
        return response.data;
    },

    // Change employee role
    updateRole: async (id: string, role: Role) => {
        const response = await apiClient.patch<Employee>(`/employees/${id}/role`, { role });
        return response.data;
    },

    // Reassign data before deletion or blocking
    reassignData: async (payload: ReassignDataPayload) => {
        const response = await apiClient.post('/employees/reassign-data', payload);
        return response.data;
    },

    // Delete an employee from the firm
    delete: async (id: string) => {
        const response = await apiClient.delete(`/employees/${id}`);
        return response.data;
    }
};
