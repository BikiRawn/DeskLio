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
import { motion, AnimatePresence } from 'framer-motion'
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '../components/ui/animated-table-rows'
import Headline from '@/components/Headline'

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
                    
                    <Headline text1="Clie" text2="nts" fontWeight="600"/>
                    <ClientAddModal onAddClient={handleAddClient} />
                </div>

                {error && (
                    <p className="text-sm text-red-500">{error}</p>
                )}

                <div className="bg-card rounded-[10px] border border-border/50 shadow-sm overflow-hidden">
                    <div className="max-h-[28em] overflow-y-auto">
                        <Table>
                            <TableHeader className="sticky top-0 z-10 shadow bg-card">
                                <TableRow className="hover:bg-transparent">
                                    <TableHead className="uppercase tracking-wide text-xs">Client Name</TableHead>
                                    <TableHead className="uppercase tracking-wide text-xs">Email</TableHead>
                                    <TableHead className="uppercase tracking-wide text-xs">Phone</TableHead>
                                    <TableHead className="uppercase tracking-wide text-xs">Projects</TableHead>
                                    <TableHead className="uppercase tracking-wide text-xs">Action</TableHead>
                                </TableRow>
                            </TableHeader>

                            {loading ? (
                                <TableBody>
                                    <TableRow className="hover:bg-transparent">
                                        <TableCell colSpan={5} className="h-36 text-center text-sm text-muted-foreground">
                                            Loading clients...
                                        </TableCell>
                                    </TableRow>
                                </TableBody>
                            ) : clients && clients.length > 0 ? (
                                <TableBody>
                                    <AnimatePresence>
                                        {clients.map((prop) => (
                                            <motion.tr
                                                key={prop.$id}
                                                layout
                                                initial={{ opacity: 0, x: -20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                exit={{ opacity: 0, x: -100 }}
                                                transition={{ duration: 0.3 }}
                                                onClick={()=> navigate(`/client/${prop.$id}`)}
                                                className="group border-b border-border/50 last:border-0 hover:bg-muted/50 transition-colors cursor-pointer"
                                            >
                                                <TableCell className="capitalize font-medium text-foreground">{prop.name}</TableCell>
                                                <TableCell className="text-muted-foreground">{prop.email}</TableCell>
                                                <TableCell className="text-muted-foreground">{prop.phone}</TableCell>
                                                <TableCell className="text-muted-foreground">{prop.project}</TableCell>
                                                <TableCell className="text-red-500 dark:text-red-500">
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
                                                </TableCell>
                                            </motion.tr>
                                        ))}
                                    </AnimatePresence>
                                </TableBody>
                            ) : (
                                <TableBody>
                                    <TableRow className="hover:bg-transparent">
                                        <TableCell colSpan={5} className="h-36">
                                            <div className="flex flex-col items-center justify-center h-full text-muted-foreground gap-2">
                                            <p className="text-lg">No Clients Yet</p>
                                            <p className="text-sm">Start by adding your first client.</p>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                </TableBody>
                            )}
                        </Table>
                    </div>
                </div>
                
            </div>
        </Container>
        </>
    )
}

export default Clients
