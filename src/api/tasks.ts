import { apiClient } from './client';
import type { Client, Declaration } from './declarations';
import type { Certificate } from './certificates';

export type TaskPriority = 'urgent' | 'high' | 'normal';
export type TaskStatus = 'new' | 'in_progress' | 'waiting' | 'review' | 'completed' | 'cancelled' | 'frozen';

export interface UserSnippet {
    id: string;
    fullName: string;
    avatarUrl?: string;
}

export interface Task {
    id: string;
    title: string;
    description?: string;
    priority: TaskPriority;
    status: TaskStatus;
    deadline?: string;

    // Relations
    creatorId: string;
    creator?: UserSnippet;
    assigneeId?: string;
    assignee?: UserSnippet;

    clientId?: string;
    client?: Client;
    companyId: string; // the firm context

    linkedDeclarationIds?: string[];
    linkedDeclarations?: Declaration[];

    linkedCertificateIds?: string[];
    linkedCertificates?: Certificate[];

    createdAt: string;
    updatedAt: string;
}

export interface CreateTaskPayload {
    title: string;
    description?: string;
    priority: TaskPriority;
    status: TaskStatus;
    deadline?: string;
    assigneeId?: string;
    clientId?: string;
    companyId: string;
    linkedDeclarationIds?: string[];
    linkedCertificateIds?: string[];
}

export const tasksApi = {
    getAll: async () => {
        const response = await apiClient.get<Task[]>('/tasks');
        return response.data;
    },

    getById: async (id: string) => {
        const response = await apiClient.get<Task>(`/tasks/${id}`);
        return response.data;
    },

    create: async (data: CreateTaskPayload) => {
        const response = await apiClient.post<Task>('/tasks', data);
        return response.data;
    },

    updateStatus: async (id: string, status: TaskStatus) => {
        const response = await apiClient.patch<Task>(`/tasks/${id}/status`, { status });
        return response.data;
    },

    update: async (id: string, data: Partial<CreateTaskPayload>) => {
        const response = await apiClient.patch<Task>(`/tasks/${id}`, data);
        return response.data;
    },

    delete: async (id: string) => {
        const response = await apiClient.delete(`/tasks/${id}`);
        return response.data;
    }
};
