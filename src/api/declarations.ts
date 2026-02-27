import { apiClient } from './client';

export interface Client {
    id: string;
    name: string;
    inn: string;
    directorName: string;
}

export interface Declaration {
    id: string;
    postNumber: string; // 5 digits
    submissionDate: string; // YYYY-MM-DD
    declarationNumber: string; // 7 digits
    fullNumber: string; // post/date/declaration
    clientId: string;
    client?: Client;
    regime: string; // e.g., 'ЭК/10'
    machineType: string; // e.g., '30/АВТО'
    machineNumbers: string[];
    notes?: string;
    assignedToId?: string;
    companyId: string;
    groupId?: string;
    status: 'draft' | 'submitted' | 'completed';
    createdAt: string;
}

export interface CreateDeclarationPayload {
    postNumber: string;
    submissionDate: string;
    declarationNumber: string;
    clientId: string;
    regime: string;
    machineType: string;
    machineNumbers: string[];
    notes?: string;
    attachmentIds?: string[];
}

export const declarationsApi = {
    getAll: async () => {
        const response = await apiClient.get<Declaration[]>('/declarations');
        return response.data;
    },

    getById: async (id: string) => {
        const response = await apiClient.get<Declaration>(`/declarations/${id}`);
        return response.data;
    },

    create: async (data: CreateDeclarationPayload) => {
        const response = await apiClient.post<Declaration>('/declarations', data);
        return response.data;
    },

    update: async (id: string, data: Partial<CreateDeclarationPayload>) => {
        const response = await apiClient.patch<Declaration>(`/declarations/${id}`, data);
        return response.data;
    },

    delete: async (id: string) => {
        const response = await apiClient.delete(`/declarations/${id}`);
        return response.data;
    }
};
