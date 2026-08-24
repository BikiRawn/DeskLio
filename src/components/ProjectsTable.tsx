import { useDispatch, useSelector } from "react-redux"
import type { AppDispatch, RootState } from "../store/store"
import { MdDelete } from "react-icons/md";
import { IoIosArrowDown } from "react-icons/io";
import { deletePoject, setPojects, updateProjectStatus} from "../store/addProjectSlice";
import dbAppwriteService from "../appwrite/appwriteDB";
import { useEffect, useRef, useState } from "react";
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

const STATUS_OPTIONS = ["In Progress", "Completed", "Pending"]

type StatusDropdownProps = {
    value: string
    onChange: (status: string) => void
    getStatusColor: (status: string) => string
}

function StatusDropdown({ value, onChange, getStatusColor }: StatusDropdownProps) {
    const [isOpen, setIsOpen] = useState(false)
    const ref = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (ref.current && !ref.current.contains(event.target as Node)) {
                setIsOpen(false)
            }
        }
        document.addEventListener("mousedown", handleClickOutside)
        return () => document.removeEventListener("mousedown", handleClickOutside)
    }, [])

    return (
        <div ref={ref} className="relative inline-block" onClick={(e) => e.stopPropagation()}>
            <button
                type="button"
                onClick={() => setIsOpen((prev) => !prev)}
                className={`flex items-center gap-1 px-3 py-1 text-[14px] font-medium rounded-full cursor-pointer transition-colors dark:${getStatusColor(value)}`}
            >
                {value}
                <IoIosArrowDown className={`text-[10px] transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -6, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -6, scale: 0.95 }}
                        transition={{ duration: 0.15 }}
                        className="absolute left-0 top-full mt-1 z-50 min-w-36 bg-card border border-border/50 rounded-lg shadow-lg py-1 overflow-hidden"
                    >
                        {STATUS_OPTIONS.map((status) => (
                            <button
                                key={status}
                                type="button"
                                onClick={() => {
                                    onChange(status)
                                    setIsOpen(false)
                                }}
                                className={`w-full text-left px-3 py-2 text-xs font-medium transition-colors hover:bg-muted/50 ${status === value ? 'text-primary' : 'text-foreground'}`}
                            >
                                {status}
                            </button>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}

function ProjectsTable() {

    const user = useSelector((state:RootState) => state.auth.data)
    const projectData = useSelector((state:RootState) => state.projects.data)
    const dispatch = useDispatch<AppDispatch>()
    const navigate = useNavigate()

    useEffect(()=>{
        const fetchProject = async () => {
            try {
                if (!user) return

                const response = await dbAppwriteService.listData(user.$id)

                dispatch(setPojects(response.documents))

            } catch (error) {
                console.log(error);
            }
        }
        fetchProject()
    },[user, dispatch])

    const handleDelete = async (id:string) => {
        try {
            await dbAppwriteService.deleteData(id)
            dispatch(deletePoject(id))
        } catch (error) {
            console.log(error);
        }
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

    const updateStatus = async (id:string, status:string) => {
        try {

            await dbAppwriteService.updateData(id, {
                status: status
            })

            dispatch(updateProjectStatus({ id, status }))

        } catch (error) {
            console.log(error)
        }
    }

    const openProjectDetails = (id: string) => {
        navigate(`/project/${id}`)
    }

    return (
        <>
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
                                            <StatusDropdown
                                                value={prop.status}
                                                onChange={(status) => updateStatus(prop.$id, status)}
                                                getStatusColor={getStatusColor}
                                            />
                                        </TableCell>
                                        <TableCell className="text-muted-foreground">
                                            <div className="flex justify-between items-center">
                                                {new Date(prop.time).toLocaleDateString()}
                                                <span
                                                    onClick={(e) => {
                                                        e.stopPropagation()
                                                        handleDelete(prop.$id)
                                                    }}
                                                    className="cursor-pointer"
                                                >
                                                    <MdDelete className="opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 text-red-500 text-xl"/>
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
        </>
    )
}

export default ProjectsTable
