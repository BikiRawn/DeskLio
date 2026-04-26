import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import clientDBservice from '../appwrite/appwriteCLT'
import dbAppwriteService from '../appwrite/appwriteDB'
import ClientAddModal from '../components/ClientAddModal'
import Container from '../layout/Container'
import type { AppDispatch, RootState } from '../store/store'
import { addClient, deleteClient, setClients } from '../store/addClientSlice'
import { deletePoject } from '../store/addProjectSlice'
import { useNavigate } from 'react-router-dom'

function Clients() {
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const user = useSelector((state: RootState) => state.auth.data);
    const clients = useSelector((state: RootState) => state.clients.clients);
    const dispatch = useDispatch<AppDispatch>();
    const navigate = useNavigate()

    useEffect(() => {
        const loadClients = async () => {
            if (!user?.$id) {
                dispatch(setClients([]));
                setLoading(false);
                return;
            }

            try {
                setLoading(true);
                setError(null);
                const response = await clientDBservice.getClientList(user.$id);
                dispatch(setClients(response.documents));
            } catch (err) {
                setError(err instanceof Error ? err.message : 'Failed to fetch clients');
            } finally {
                setLoading(false);
            }
        };

        loadClients();
    }, [dispatch, user?.$id]);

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
            dispatch(addClient(newClient));
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to add client');
        }
    };

    //delete project when deleting the client
    const handleDeleteClient = async (id: string) => {
        if (!user?.$id) {
            setError('Please login to delete clients');
            return;
        }

        try {
            setError(null);

            const targetClient = clients.find((client) => client.$id === id);

            if (!targetClient) {
                throw new Error('Client not found');
            }

            const allProjects = await dbAppwriteService.listData(user.$id);
            const clientName = targetClient.name.trim().toLowerCase();

            const matchedProjects = allProjects.documents.filter((project) =>
                project.client.trim().toLowerCase() === clientName
            );

            await Promise.all(
                matchedProjects.map((project) => dbAppwriteService.deleteData(project.$id))
            );

            await clientDBservice.deleteClient(id);

            matchedProjects.forEach((project) => {
                dispatch(deletePoject(project.$id));
            });

            dispatch(deleteClient(id));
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
                                <tbody className="divide-y divide-stone-200 dark:divide-(--zd12-color)">
                                    {clients.map((prop) => (
                                        <tr onClick={()=> navigate(`/client/${prop.$id}`)} key={prop.$id} className="group cursor-pointer dark:bg-[#27272a] hover:bg-gray-50 dark:hover:bg-gray-800/50 transition">
                                            <td className="capitalize px-6 py-4 text-sm font-medium text-stone-800 dark:text-(--zd5-color)">{prop.name}</td>
                                            <td className="px-6 py-4 text-sm text-stone-600 dark:text-(--zd5-color)">{prop.email}</td>
                                            <td className="px-6 py-4 text-sm text-stone-600 dark:text-(--zd5-color)">{prop.phone}</td>
                                            <td className="px-6 py-4 text-sm text-stone-600 dark:text-(--zd5-color)">{prop.project}</td>
                                            <td className="px-6 py-4 text-sm text-red-500 dark:text-red-500">
                                                <button
                                                    type="button"
                                                    className="cursor-pointer"
                                                    onClick={(event) => {
                                                        event.stopPropagation();
                                                        void handleDeleteClient(prop.$id);
                                                    }}
                                                >
                                                    Delete
                                                </button>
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
