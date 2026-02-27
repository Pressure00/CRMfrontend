import { apiClient } from './client';
import type { Client, Declaration } from './declarations';

export interface Certificate {
    id: string;
    number?: string; // Appears after completion
    status: 'pending_review' | 'waiting_payment' | 'in_progress' | 'completed' | 'rejected';
    type: string; // The type of certification requested
    deadline: string;
    notes?: string;

    // Relations
    clientId: string;
    client?: Client;
    declarantCompanyId: string; // The firm asking for the cert
    certificationCompanyId: string; // The firm providing the cert

    linkedDeclarations?: Declaration[];

    createdAt: string;
    updatedAt: string;
}

export interface CreateCertificatePayload {
    certificationCompanyId: string;
    type: string;
    deadline: string;
    clientId: string;
    linkedDeclarationIds?: string[];
    notes?: string;
    attachmentIds?: string[];
}

export const certificatesApi = {
    getAll: async (role: 'declarant' | 'certification') => {
        // In a real app, the backend might filter automatically based on token role, 
        // but passing it helps mock logic if needed.
        const response = await apiClient.get<Certificate[]>('/certificates', { params: { role } });
        return response.data;
    },

    getById: async (id: string) => {
        const response = await apiClient.get<Certificate>(`/certificates/${id}`);
        return response.data;
    },

    create: async (data: CreateCertificatePayload) => {
        const response = await apiClient.post<Certificate>('/certificates', data);
        return response.data;
    },

    updateStatus: async (id: string, status: Certificate['status'], number?: string) => {
        const response = await apiClient.patch<Certificate>(`/certificates/${id}/status`, { status, number });
        return response.data;
    }
};
