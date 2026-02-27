import { apiClient } from './client';

export interface PartnerCompany {
    id: string;
    name: string;
    inn: string;
    activityType: 'declarant' | 'certification';
    directorName?: string;
    phone?: string;
    email?: string;
}

export type PartnershipStatus = 'pending' | 'active' | 'rejected' | 'blocked';

export interface PartnershipRequest {
    id: string;
    senderCompanyId: string;
    receiverCompanyId: string;
    senderCompany: PartnerCompany;
    receiverCompany: PartnerCompany;
    status: PartnershipStatus;
    requestedAt: string;
    respondedAt?: string;
}

export const partnersApi = {
    // Get active partners (accepted requests in either direction)
    getActivePartners: async () => {
        const response = await apiClient.get<PartnerCompany[]>('/partners');
        return response.data;
    },

    // Search global companies by INN to send a request
    searchCompanies: async (inn: string) => {
        const response = await apiClient.get<PartnerCompany[]>(`/companies/search?inn=${inn}`);
        return response.data;
    },

    // Get incoming/outgoing requests
    getRequests: async (type: 'incoming' | 'outgoing') => {
        const response = await apiClient.get<PartnershipRequest[]>(`/partners/requests`, { params: { type } });
        return response.data;
    },

    // Send a partnership request to a company ID
    sendRequest: async (targetCompanyId: string) => {
        const response = await apiClient.post<PartnershipRequest>('/partners/requests', { targetCompanyId });
        return response.data;
    },

    // Accept, Reject, Block requests
    updateRequestStatus: async (requestId: string, status: 'active' | 'rejected' | 'blocked') => {
        const response = await apiClient.patch<PartnershipRequest>(`/partners/requests/${requestId}/status`, { status });
        return response.data;
    },

    // Remove an active partner
    removePartner: async (partnerCompanyId: string) => {
        const response = await apiClient.delete(`/partners/${partnerCompanyId}`);
        return response.data;
    }
};
