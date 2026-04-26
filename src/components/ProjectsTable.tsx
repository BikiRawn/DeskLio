import { useDispatch, useSelector } from "react-redux"
import type { AppDispatch, RootState } from "../store/store"
import { MdDelete } from "react-icons/md";
import { deletePoject, setPojects, updateProjectStatus} from "../store/addProjectSlice";
import dbAppwriteService from "../appwrite/appwriteDB";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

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

    // const getStatusColor = (status:string) => {
    // const normalized = status.toLowerCase()

    // if (normalized === "in progress")
    //     return "bg-blue-50 text-blue-600"

    // if (normalized === "completed")
    //     return "bg-green-50 text-green-600"

    // if (normalized === "pending")
    //     return "bg-amber-50 text-amber-600"

    //     return "bg-gray-100 text-gray-600"
    // }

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
        <div className="bg-(--zd5-color) dark:bg-(--zdark-color) rounded-[10px] border border-stone-200 dark:border-(--zd12-color) shadow-sm overflow-hidden">
            <div className="max-h-[28em] overflow-y-auto">
                <table className="w-full text-left">
                    <thead className="z-10 sticky top-0 shadow bg-stone-50 dark:bg-(--zd12-color) border-b border-stone-200 dark:border-(--zd12-color)">
                        <tr>
                            <th className="px-6 py-3 dark:text-(--zd5-color) text-xs font-semibold uppercase tracking-wide text-gray-500">Project</th>
                            <th className="px-6 py-3 dark:text-(--zd5-color) text-xs font-semibold uppercase tracking-wide text-gray-500">Client</th>
                            <th className="px-6 py-3 dark:text-(--zd5-color) text-xs font-semibold uppercase tracking-wide text-gray-500">Status</th>
                            <th className="px-6 py-3 dark:text-(--zd5-color) text-xs font-semibold uppercase tracking-wide text-gray-500">Deadline</th>
                        </tr>
                    </thead>

                    {projectData && projectData.length > 0 ? (
                        <tbody className="divide-y divide-stone-200 dark:divide-(--zd125-color)">
                            {projectData.map((prop) => (
                                <tr
                                    key={prop.$id}
                                    onClick={() => openProjectDetails(prop.$id)}
                                    className="group dark:bg-[#27272a] hover:bg-gray-50 dark:hover:bg-gray-800/50 transition cursor-pointer"
                                >
                                    <td className="capitalize px-6 py-4 text-sm font-medium text-stone-800 dark:text-(--zd5-color)">{prop.name}</td>
                                    <td className="capitalize px-6 py-4 text-sm text-stone-600 dark:text-(--zd5-color)">{prop.client}</td>
                                    <td className="px-6 py-4">
                                        <select
                                            value={prop.status}
                                            onChange={(e)=>updateStatus(prop.$id, e.target.value)}
                                            onClick={(e) => e.stopPropagation()}
                                            className={`px-3 py-1 text-xs font-medium rounded-full focus:outline-none focus:ring-2 focus:ring-slate-200 cursor-pointer ${getStatusColor(prop.status)}`}
                                        >
                                            <option>In Progress</option>
                                            <option>Completed</option>
                                            <option>Pending</option>
                                        </select>
                                        {/* <span >{prop.status}</span> */}
                                    </td>
                                    <td className="flex justify-between items-center px-6 py-4 text-sm text-stone-600 dark:text-(--zd5-color)">
                                        {new Date(prop.time).toLocaleDateString()} 
                                        <span
                                            onClick={(e) => {
                                                e.stopPropagation()
                                                handleDelete(prop.$id)
                                            }}
                                            className="cursor-pointer "
                                        >
                                            <MdDelete className="opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 text-red-500 text-xl"/>
                                        </span> 
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    ) : (
                        <tbody>
                            <tr>
                                <td colSpan={4} className="h-36">
                                    <div className="flex flex-col items-center justify-center h-full text-gray-500 gap-2">
                                    <p className="text-lg">No Projects Yet</p>
                                    <p className="text-sm">Start by adding your first project.</p>
                                    </div>
                                </td>
                            </tr>
                        </tbody>
                    )}
                </table>
            </div>
        </div>
        </>
    )
}

export default ProjectsTable
