import { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import clientDBservice from '../appwrite/appwriteCLT'
import ClientAddModal from '../components/ClientAddModal'
import Container from '../layout/Container'
import type { RootState } from '../store/store'
import type { ClientsDocument } from '../type/type'

function Clients() {
    const [clients, setClients] = useState<ClientsDocument[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const user = useSelector((state: RootState) => state.auth.data);

    useEffect(() => {
        const loadClients = async () => {
            if (!user?.$id) {
                setClients([]);
                setLoading(false);
                return;
            }

            try {
                setLoading(true);
                setError(null);
                const response = await clientDBservice.getClientList(user.$id);
                setClients(response.documents);
            } catch (err) {
                setError(err instanceof Error ? err.message : 'Failed to fetch clients');
            } finally {
                setLoading(false);
            }
        };

        loadClients();
    }, [user?.$id]);

    type Client = {
        name: string; 
        email: string; 
        phone: string; 
        project: string
    }

    const handleAddClient = async (client: Client) => {
        if (!user?.$id) {
            setError('Please login to add clients');
            return;
        }

        try {
            setError(null);
            const newClient = await clientDBservice.createData({
                ...client,
                userId: user.$id,
                userName: user.name ?? 'None',
            });
            setClients((prevClients) => [newClient, ...prevClients]);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to add client');
        }
    };

    const handleDeleteClient = async (id: string) => {
        try {
            setError(null);
            await clientDBservice.deleteClient(id);
            setClients((prevClients) => prevClients.filter((client) => client.$id !== id));
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to delete client');
        }
    };

    return (
        <>
        <Container classname={'py-8 px-12 min-h-dvh'}>
            <div className="space-y-6">

                <div className="flex items-center justify-between">
                    
                    <h1 className='text-2xl text-stone-800 dark:text-white font-medium'>Clients</h1>

                    <ClientAddModal onAddClient={handleAddClient} />
                </div>

                {error && (
                    <p className="text-sm text-red-500">{error}</p>
                )}

                <div className="bg-(--zd5-color) dark:bg-(--zdark-color) rounded-[10px] border border-stone-200 dark:border-(--zd12-color) shadow-sm overflow-hidden">
                    <div className="max-h-[28em] overflow-y-auto">
                        <table className="w-full text-left">
                            <thead className="z-10 sticky top-0 shadow bg-stone-50 dark:bg-(--zd12-color) border-b border-stone-200 dark:border-(--zd12-color)">
                                <tr>
                                    <th className="px-6 py-3 dark:text-(--zd5-color) text-xs font-semibold uppercase tracking-wide text-gray-500">Client Name</th>
                                    <th className="px-6 py-3 dark:text-(--zd5-color) text-xs font-semibold uppercase tracking-wide text-gray-500">Email</th>
                                    <th className="px-6 py-3 dark:text-(--zd5-color) text-xs font-semibold uppercase tracking-wide text-gray-500">Phone</th>
                                    <th className="px-6 py-3 dark:text-(--zd5-color) text-xs font-semibold uppercase tracking-wide text-gray-500">Projects</th>
                                    <th className="px-6 py-3 dark:text-(--zd5-color) text-xs font-semibold uppercase tracking-wide text-gray-500">Action</th>
                                </tr>
                            </thead>

                            {loading ? (
                                <tbody>
                                    <tr>
                                        <td colSpan={5} className="h-36 text-center text-sm text-gray-500 dark:text-(--zd5-color)">
                                            Loading clients...
                                        </td>
                                    </tr>
                                </tbody>
                            ) : clients && clients.length > 0 ? (
                                <tbody className="divide-y divide-stone-200 dark:divide-(--zd125-color)">
                                    {clients.map((prop) => (
                                        <tr key={prop.$id} className="group dark:bg-[#18181b] hover:bg-gray-50 dark:hover:bg-gray-800/50 transition">
                                            <td className="capitalize px-6 py-4 text-sm font-medium text-stone-800 dark:text-(--zd1-color)">{prop.name}</td>
                                            <td className="capitalize px-6 py-4 text-sm text-stone-600 dark:text-(--zd5-color)">{prop.email}</td>
                                            <td className="capitalize px-6 py-4 text-sm text-stone-600 dark:text-(--zd5-color)">{prop.phone}</td>
                                            <td className="capitalize px-6 py-4 text-sm text-stone-600 dark:text-(--zd5-color)">{prop.project}</td>
                                            <td
                                                className="capitalize px-6 py-4 text-sm text-red-500 dark:text-red-500 cursor-pointer"
                                                onClick={() => handleDeleteClient(prop.$id)}
                                            >
                                                Delete
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            ) : (
                                <tbody>
                                    <tr>
                                        <td colSpan={5} className="h-36">
                                            <div className="flex flex-col items-center justify-center h-full text-gray-500 gap-2">
                                            <p className="text-lg">No Clients Yet</p>
                                            <p className="text-sm">Start by adding your first client.</p>
                                            </div>
                                        </td>
                                    </tr>
                                </tbody>
                            )}
                        </table>
                    </div>
                </div>
                
            </div>

        </Container>
        </>
    )
}

export default Clients
