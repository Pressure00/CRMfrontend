import { apiClient } from './client';

export interface Client {
    id: string;

    // Core details
    name: string; // ООО, ИП и т.д.
    shortName?: string;
    inn: string;
    kpp?: string;
    ogrn?: string;

    // Contacts
    legalAddress?: string;
    actualAddress?: string;
    directorName?: string;
    contactPerson?: string;
    phone?: string;
    email?: string;

    // Bank details
    bankName?: string;
    bik?: string;
    checkingAccount?: string;
    correspondentAccount?: string;

    // Foreign trade details (ВЭД)
    customsCode?: string; // Код таможенного органа регистрации

    // Relations
    companyId: string; // The CRM owner firm

    createdAt: string;
    updatedAt: string;
}

export interface CreateClientPayload extends Omit<Client, 'id' | 'createdAt' | 'updatedAt'> { }

export const clientsApi = {
    getAll: async () => {
        const response = await apiClient.get<Client[]>('/clients');
        return response.data;
    },

    getById: async (id: string) => {
        const response = await apiClient.get<Client>(`/clients/${id}`);
        return response.data;
    },

    create: async (data: Partial<CreateClientPayload>) => {
        const response = await apiClient.post<Client>('/clients', data);
        return response.data;
    },

    update: async (id: string, data: Partial<CreateClientPayload>) => {
        const response = await apiClient.patch<Client>(`/clients/${id}`, data);
        return response.data;
    },

    delete: async (id: string) => {
        const response = await apiClient.delete(`/clients/${id}`);
        return response.data;
    }
};
