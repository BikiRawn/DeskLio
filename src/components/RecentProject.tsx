import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../store/store";
import { useEffect } from "react";
import appwriteService from "../appwrite/appwrite";
import dbAppwriteService from "../appwrite/appwriteDB";
import { setPojects } from "../store/addProjectSlice";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "./ui/animated-table-rows";

function RecentProject() {
    const projectData = useSelector((state:RootState)=> state.projects.data)
    const dispatch = useDispatch<AppDispatch>()
    const navigate = useNavigate()

    useEffect(()=>{
        const fetchProject = async () => {
            try {
                const user = await appwriteService.getCurrentUser()

                if (!user) return

                const response = await dbAppwriteService.recentListData(user.$id)
                dispatch(setPojects(response.documents))
            } catch (error) {
                console.log(error);
            }
        }
        fetchProject()
    },[dispatch])

    const openProjectDetails = (id: string) => {
        navigate(`/project/${id}`)
    }

    const getStatusColor = (status:string) => {
        const normalizedStatus = status.trim().toLowerCase()

        switch (normalizedStatus) {
            case "in progress":
            case "active project":
            case "active projects":
                return "bg-(--zd10-color) text-(--zd11-color)"
            case "completed":
                return 'bg-(--zd17-color) text-(--zd16-color)'
            case "pending":
                return "bg-amber-50 text-amber-600"
            default:
                return "bg-gray-100 text-gray-600"
        }
    }

    return (
        <div className="bg-card rounded-[10px] border border-border/50 shadow-sm overflow-hidden">
            <div className="max-h-[28em] overflow-y-auto">
                <Table>
                    <TableHeader className="sticky top-0 z-10 shadow bg-card">
                        <TableRow className="hover:bg-transparent">
                            <TableHead className="uppercase tracking-wide text-xs">Project</TableHead>
                            <TableHead className="uppercase tracking-wide text-xs">Client</TableHead>
                            <TableHead className="uppercase tracking-wide text-xs">Status</TableHead>
                            <TableHead className="uppercase tracking-wide text-xs">Deadline</TableHead>
                        </TableRow>
                    </TableHeader>

                    {projectData && projectData.length > 0 ? (
                        <TableBody>
                            <AnimatePresence>
                                {projectData.map((prop) => (
                                    <motion.tr
                                        key={prop.$id}
                                        layout
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -100 }}
                                        transition={{ duration: 0.3 }}
                                        onClick={() => openProjectDetails(prop.$id)}
                                        className="group border-b border-border/50 last:border-0 hover:bg-muted/50 transition-colors cursor-pointer"
                                    >
                                        <TableCell className="capitalize font-medium text-foreground">{prop.name}</TableCell>
                                        <TableCell className="capitalize text-muted-foreground">{prop.client}</TableCell>
                                        <TableCell>
                                            <span className={`px-3 py-1 text-[14px] font-medium rounded-full border border-${getStatusColor(prop.status)}`}>{prop.status}</span>
                                        </TableCell>
                                        <TableCell className="text-muted-foreground">
                                            <div className="flex justify-between items-center">
                                                {new Date(prop.time).toLocaleDateString()}
                                                <span onClick={() => openProjectDetails(prop.$id)} className="cursor-pointer">
                                                    <span className="opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 text-primary">Details</span>
                                                </span>
                                            </div>
                                        </TableCell>
                                    </motion.tr>
                                ))}
                            </AnimatePresence>
                        </TableBody>
                    ) : (
                        <TableBody>
                            <TableRow className="hover:bg-transparent">
                                <TableCell colSpan={4} className="h-36">
                                    <div className="flex flex-col items-center justify-center h-full text-muted-foreground gap-2">
                                        <p className="text-lg">No Projects Yet</p>
                                        <p className="text-sm">Start by adding your first project.</p>
                                    </div>
                                </TableCell>
                            </TableRow>
                        </TableBody>
                    )}
                </Table>
            </div>
        </div>
    )
}

export default RecentProject
