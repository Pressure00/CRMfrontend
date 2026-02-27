import { useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Building2, Search, ArrowRight, UserPlus } from 'lucide-react';
import { useAuthStore } from '../../store/auth';

type SetupMode = 'create' | 'join' | null;

export function CompanyOnboarding() {
    const navigate = useNavigate();
    const location = useLocation();
    const { login } = useAuthStore();
    const [mode, setMode] = useState<SetupMode>(null);

    // Registration data passed from previous step
    const registeredUser = location.state?.registeredUser || null;

    const [createData, setCreateData] = useState({ name: '', inn: '' });
    const [joinData, setJoinData] = useState({ inn: '', name: '' }); // name auto-fills when INN is valid
    const [error, setError] = useState('');

    const handleCreateSubmit = (e: FormEvent) => {
        e.preventDefault();
        if (createData.inn.length !== 9) {
            setError('ИНН должен состоять из 9 цифр.');
            return;
        }
        // Simulate API calls and admin notification
        alert('Company created! Notification sent to Admin. You will be assigned as Director shortly.');

        // Auto-login logic placeholder for mock
        login({
            id: 'mock-id',
            fullName: registeredUser?.fullName || 'User',
            email: registeredUser?.email || 'user@example.com',
            phone: registeredUser?.phone || '+000',
            activityType: registeredUser?.activityType || 'declarant',
            role: 'director', // Assuming creator becomes director after admin approval
            companyId: 'mock-company'
        });

        navigate('/dashboard');
    };

    const handleJoinSearchInn = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setJoinData({ ...joinData, inn: value });
        setError('');

        if (value.length === 9) {
            // Simulate API call to find company
            if (value === '123456789') {
                setJoinData({ inn: value, name: 'ООО ОГУРЦОВЫЙ' });
            } else {
                setJoinData({ inn: value, name: '' });
                setError('Фирма не найдена. Проверьте правильность ИНН.');
            }
        } else {
            setJoinData(prev => ({ ...prev, name: '' }));
        }
    };

    const handleJoinSubmit = (e: FormEvent) => {
        e.preventDefault();
        if (!joinData.name) {
            setError('Company not found.');
            return;
        }
        // Simulate sending request to Director
        alert(`Request sent to the director of ${joinData.name}.`);

        // Auto-login placeholder (might require waiting for approval in real app)
        login({
            id: 'mock-id-2',
            fullName: registeredUser?.fullName || 'Employee',
            email: registeredUser?.email || 'emp@example.com',
            phone: registeredUser?.phone || '+000',
            activityType: registeredUser?.activityType || 'declarant',
            role: 'declarant',
            companyId: 'mock-company-2'
        });

        navigate('/dashboard');
    };

    if (!mode) {
        return (
            <div className="min-h-screen bg-surface-50 flex items-center justify-center p-4">
                <div className="max-w-2xl w-full">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-extrabold text-gray-900">Welcome to Tribute CRM</h2>
                        <p className="mt-4 text-lg text-gray-600">To continue, please create a new company profile or join an existing one.</p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                        <button
                            onClick={() => setMode('create')}
                            className="flex flex-col items-center p-8 bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all border border-gray-100 group"
                        >
                            <div className="h-16 w-16 bg-blue-50 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                                <Building2 className="h-8 w-8 text-primary-600" />
                            </div>
                            <h3 className="mt-6 text-xl font-bold text-gray-900">Create a Company</h3>
                            <p className="mt-2 text-center text-sm text-gray-500">Register a new company to the system and become the director.</p>
                        </button>

                        <button
                            onClick={() => setMode('join')}
                            className="flex flex-col items-center p-8 bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all border border-gray-100 group"
                        >
                            <div className="h-16 w-16 bg-green-50 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                                <UserPlus className="h-8 w-8 text-green-600" />
                            </div>
                            <h3 className="mt-6 text-xl font-bold text-gray-900">Join a Company</h3>
                            <p className="mt-2 text-center text-sm text-gray-500">Request access to an already registered company via their INN.</p>
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-surface-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
            <div className="sm:mx-auto sm:w-full sm:max-w-md">
                <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
                    {mode === 'create' ? 'Create Company' : 'Join Company'}
                </h2>
                <button
                    onClick={() => { setMode(null); setError(''); }}
                    className="w-full text-center mt-2 text-sm text-primary-600 hover:text-primary-700 font-medium"
                >
                    ← Back to selection
                </button>
            </div>

            <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
                <div className="bg-white py-8 px-4 shadow-xl sm:rounded-3xl sm:px-10">

                    {mode === 'create' ? (
                        <form className="space-y-6" onSubmit={handleCreateSubmit}>
                            <div>
                                <label htmlFor="companyName" className="block text-sm font-medium text-gray-700">Company Name</label>
                                <div className="mt-1">
                                    <input
                                        id="companyName"
                                        type="text"
                                        required
                                        value={createData.name}
                                        onChange={(e) => setCreateData({ ...createData, name: e.target.value })}
                                        className="block w-full px-3 py-2.5 border border-gray-300 rounded-xl shadow-sm focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                                        placeholder="ООО ОГУРЦОВЫЙ"
                                    />
                                </div>
                            </div>
                            <div>
                                <label htmlFor="companyInn" className="block text-sm font-medium text-gray-700">Company INN (9 digits)</label>
                                <div className="mt-1">
                                    <input
                                        id="companyInn"
                                        type="text"
                                        required
                                        maxLength={9}
                                        value={createData.inn}
                                        onChange={(e) => {
                                            const val = e.target.value.replace(/\D/g, ''); // keep only digits
                                            setCreateData({ ...createData, inn: val });
                                            if (val.length > 0 && val.length !== 9) setError('ИНН должен состоять из 9 цифр.');
                                            else setError('');
                                        }}
                                        className="block w-full px-3 py-2.5 border border-gray-300 rounded-xl shadow-sm focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                                        placeholder="123456789"
                                    />
                                </div>
                                {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
                            </div>

                            <button
                                type="submit"
                                disabled={!!error || createData.inn.length !== 9 || !createData.name}
                                className="w-full flex justify-center py-2.5 px-4 border border-transparent rounded-xl shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 disabled:opacity-50 transition-all"
                            >
                                Register Company
                            </button>
                        </form>
                    ) : (
                        <form className="space-y-6" onSubmit={handleJoinSubmit}>
                            <div>
                                <label htmlFor="searchInn" className="block text-sm font-medium text-gray-700">Enter Company INN</label>
                                <div className="mt-1 relative">
                                    <input
                                        id="searchInn"
                                        type="text"
                                        required
                                        maxLength={9}
                                        value={joinData.inn}
                                        onChange={handleJoinSearchInn}
                                        className="block w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-xl shadow-sm focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                                        placeholder="123456789"
                                    />
                                    <Search className="h-5 w-5 text-gray-400 absolute left-3 top-2.5" />
                                </div>
                                <p className="mt-2 text-xs text-gray-500">Try 123456789 for mock success</p>
                                {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
                            </div>

                            <div>
                                <label htmlFor="foundName" className="block text-sm font-medium text-gray-700">Company Name</label>
                                <div className="mt-1">
                                    <input
                                        id="foundName"
                                        type="text"
                                        disabled
                                        value={joinData.name}
                                        className="block w-full px-3 py-2.5 bg-gray-50 border border-gray-300 rounded-xl shadow-sm text-gray-500 sm:text-sm"
                                        placeholder="Auto-filled when INN is found"
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={!joinData.name}
                                className="w-full flex justify-center py-2.5 px-4 border border-transparent rounded-xl shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 disabled:opacity-50 transition-all"
                            >
                                Send Request to Join
                                <ArrowRight className="ml-2 h-4 w-4" />
                            </button>
                        </form>
                    )}

                </div>
            </div>
        </div>
    );
}
