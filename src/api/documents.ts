import { apiClient } from './client';
import type { UserSnippet } from './tasks';

export interface Document {
    id: string;
    name: string;
    type: 'folder' | 'file';
    mimeType?: string;
    size?: number; // bytes
    url?: string;

    parentId?: string | null; // null means root

    ownerId: string;
    owner?: UserSnippet;
    companyId: string;

    sharedWithCompanyIds?: string[];

    createdAt: string;
    updatedAt: string;
}

export interface CreateDocumentPayload {
    name: string;
    type: 'folder' | 'file';
    parentId?: string | null;
    companyId: string;
    // For real files, typically FormData is used, but keeping simple for API design
    file?: File;
}

export const documentsApi = {
    getAll: async (parentId?: string | null) => {
        const response = await apiClient.get<Document[]>('/documents', {
            params: { parentId: parentId || 'root' }
        });
        return response.data;
    },

    getById: async (id: string) => {
        const response = await apiClient.get<Document>(`/documents/${id}`);
        return response.data;
    },

    create: async (payload: CreateDocumentPayload) => {
        // Mocking multipart form data logic conceptually
        const formData = new FormData();
        formData.append('name', payload.name);
        formData.append('type', payload.type);
        formData.append('companyId', payload.companyId);
        if (payload.parentId) formData.append('parentId', payload.parentId);
        if (payload.file) formData.append('file', payload.file);

        const response = await apiClient.post<Document>('/documents', formData, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        });
        return response.data;
    },

    delete: async (id: string) => {
        const response = await apiClient.delete(`/documents/${id}`);
        return response.data;
    }
};
