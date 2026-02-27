import { useState, useEffect } from 'react';
import { declarationsApi } from '../../api/declarations';
import type { Declaration } from '../../api/declarations';
import { Plus, Search, Filter, Folder, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';

export function DeclarationsList() {
    const [declarations, setDeclarations] = useState<Declaration[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        // Fetch from API
        declarationsApi.getAll()
            .then(data => {
                setDeclarations(data);
                setIsLoading(false);
            })
            .catch(error => {
                console.error("Failed to load declarations", error);

                // Mock fallback for UI development without backend
                setDeclarations([
                    {
                        id: '1',
                        postNumber: '26001',
                        submissionDate: '22.12.2025',
                        declarationNumber: '0010722',
                        fullNumber: '26001/22.12.2025/0010722',
                        clientId: 'c1',
                        client: { id: 'c1', name: 'ООО РОМАШКА', inn: '123456789', directorName: 'Иванов' },
                        regime: 'ЭК/10',
                        machineType: '30/АВТО',
                        machineNumbers: ['А123ВВ77'],
                        companyId: 'comp1',
                        status: 'completed',
                        createdAt: new Date().toISOString()
                    }
                ]);
                setIsLoading(false);
            });
    }, []);

    const filteredDeclarations = declarations.filter(d =>
        d.fullNumber.includes(searchTerm) ||
        d.client?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        d.regime.includes(searchTerm)
    );

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight flex items-center gap-3">
                        <FileText className="h-8 w-8 text-primary-600" />
                        Declarations
                    </h1>
                    <p className="text-gray-500 mt-1">Manage, group, and track your customs declarations.</p>
                </div>
                <div className="flex items-center gap-3">
                    <button className="flex items-center px-4 py-2 bg-white border border-gray-200 rounded-xl shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
                        <Folder className="h-4 w-4 mr-2" />
                        Groups
                    </button>
                    <Link
                        to="/declarations/new"
                        className="flex items-center px-4 py-2 border border-transparent rounded-xl shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 transition-colors"
                    >
                        <Plus className="h-4 w-4 mr-2" />
                        New Declaration
                    </Link>
                </div>
            </div>

            <div className="bg-white rounded-3xl shadow-sm border border-surface-100 glass overflow-hidden">
                <div className="p-4 border-b border-surface-100 flex flex-col sm:flex-row gap-4">
                    <div className="relative flex-1">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Search className="h-5 w-5 text-gray-400" />
                        </div>
                        <input
                            type="text"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="block w-full pl-10 pr-3 py-2 border border-gray-200 rounded-xl leading-5 bg-gray-50/50 placeholder-gray-400 focus:outline-none focus:bg-white focus:ring-1 focus:ring-primary-500 focus:border-primary-500 sm:text-sm transition-all"
                            placeholder="Search by number, client, regime..."
                        />
                    </div>
                    <button className="flex items-center px-4 py-2 bg-white border border-gray-200 rounded-xl shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
                        <Filter className="h-4 w-4 mr-2" />
                        Advanced Filters
                    </button>
                </div>

                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Number</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Client</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Regime</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Transport</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {isLoading ? (
                                <tr><td colSpan={5} className="px-6 py-12 text-center text-gray-500">Loading declarations...</td></tr>
                            ) : filteredDeclarations.length === 0 ? (
                                <tr><td colSpan={5} className="px-6 py-12 text-center text-gray-500">No declarations found.</td></tr>
                            ) : filteredDeclarations.map((dec) => (
                                <tr key={dec.id} className="hover:bg-gray-50 transition-colors cursor-pointer group">
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="font-medium text-gray-900 group-hover:text-primary-600 transition-colors">{dec.fullNumber}</div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        {dec.client?.name || 'Unknown'}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                            {dec.regime}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        {dec.machineType}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${dec.status === 'completed' ? 'bg-green-100 text-green-800' :
                                            dec.status === 'draft' ? 'bg-gray-100 text-gray-800' : 'bg-yellow-100 text-yellow-800'
                                            }`}>
                                            {dec.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
