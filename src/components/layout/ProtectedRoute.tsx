import { Navigate } from 'react-router-dom';
import { useAuthStore } from '../../store/auth';
import { AppLayout } from './AppLayout';
import type { ReactNode } from 'react';

export const ProtectedRoute = ({ children }: { children: ReactNode }) => {
    const { isAuthenticated } = useAuthStore();

    if (!isAuthenticated) return <Navigate to="/login" replace />;

    return <AppLayout>{children}</AppLayout>;
};
