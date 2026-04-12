import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import Container from "../layout/Container";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import type { AppDispatch, RootState } from "../store/store";
import clientDBservice from "../appwrite/appwriteCLT";
import dbAppwriteService from "../appwrite/appwriteDB";
import { setClients } from "../store/addClientSlice";
import { setPojects } from "../store/addProjectSlice";

function ClientDetails() {
    const { id } = useParams();
    const dispatch = useDispatch<AppDispatch>();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);

    const user = useSelector((state: RootState) => state.auth.data);
    const clients = useSelector((state: RootState) => state.clients.clients);
    const projects = useSelector((state: RootState) => state.projects.data);

    useEffect(() => {
        if (!user?.$id) {
            setLoading(false);
            return;
        }

        const loadData = async () => {
            try {
                setLoading(true);

                const clientResponse = await clientDBservice.getClientList(user.$id);
                const projectResponse = await dbAppwriteService.listData(user.$id);

                dispatch(setClients(clientResponse.documents));
                dispatch(setPojects(projectResponse.documents));
            } catch (error) {
                console.log(error);
            } finally {
                setLoading(false);
            }
        };

        loadData();
    }, [dispatch, user?.$id]);

    // Get current client
    const client = clients.find((clnt) => clnt.$id === id);

    // Filter projects using clientId
    const clientProjects = useMemo(() => {
        if (!client) return [];
        const clientName = client.name.trim().toLowerCase();
        return projects.filter((project) => project.client.trim().toLowerCase() === clientName);
    }, [client, projects]);

    const formatDeadline = (value: string) => {
        const parsedDate = new Date(value);
        return Number.isNaN(parsedDate.getTime()) ? value : parsedDate.toLocaleDateString();
    };

    const openProjectDetails = (projectId: string) => {
        navigate(`/project/${projectId}`);
    };

    if (loading) {
        return (
            <Container classname="flex justify-center items-center">
                <div className="flex justify-center p-6">Loading client details...</div>
            </Container>
        );
    }

    if (!client) {
        return (
            <Container classname="flex justify-center items-center">
                <div className="flex justify-center p-6">Client not found</div>
            </Container>
        );
    }

    return (
        <Container classname={"py-8 px-12"}>
            <h1 className="text-2xl text-(--zd6-color) dark:text-(--zd5-color) font-medium">Client Details</h1>

            <div className="pt-8 space-y-8 max-w-7xl mx-auto pb-12 px-4">
                {/* Client Info Section - Glassmorphism Style */}
                <section className="relative overflow-hidden bg-white/70 dark:bg-slate-900/50 backdrop-blur-xl p-1 rounded-4xl border border-white dark:border-slate-800 shadow-[0px_3px_12px_rgba(0,0,0,0.09)]">
                    <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-100 dark:divide-slate-800">
                        {/* Stat Item Template */}
                        <div className="group p-8 transition-all duration-500 hover:bg-white/50 dark:hover:bg-slate-800/30">
                            <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-indigo-500 dark:text-indigo-400 mb-2">
                                Client Name
                            </p>
                            <h2 className="text-xl capitalize font-semibold text-slate-900 dark:text-white group-hover:translate-x-1 transition-transform duration-300">
                                {client.name}
                            </h2>
                        </div>

                        <div className="group p-8 transition-all duration-500 hover:bg-white/50 dark:hover:bg-slate-800/30">
                            <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-indigo-500 dark:text-indigo-400 mb-2">
                                Email Address
                            </p>
                            <h2 className="text-xl font-semibold text-slate-900 dark:text-white group-hover:translate-x-1 transition-transform duration-300">
                                {client.email}
                            </h2>
                        </div>

                        <div className="group p-8 transition-all duration-500 hover:bg-white/50 dark:hover:bg-slate-800/30">
                            <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-indigo-500 dark:text-indigo-400 mb-2">
                                Phone Number
                            </p>
                            <h2 className="text-xl font-semibold text-slate-900 dark:text-white group-hover:translate-x-1 transition-transform duration-300">
                                {client.phone}
                            </h2>
                        </div>
                    </div>
                </section>

                {/* Projects Section */}
                <div className="space-y-6">
                    {/* Header with Glass Pill */}
                    <div className="flex items-center justify-between px-2">
                        <div className="space-y-1">
                            <h3 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Active Projects</h3>
                            <p className="text-sm text-slate-500">Manage and track client deliverables</p>
                        </div>

                        <span className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mr-2 animate-pulse" />
                            {clientProjects.length} total
                        </span>
                    </div>

                    {/* Project Grid/List */}
                    {clientProjects.length === 0 ? (
                        <div className="bg-slate-50/50 dark:bg-slate-900/20 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-4xl py-20 flex flex-col items-center">
                            <p className="text-slate-900 dark:text-slate-100 font-medium">No projects found</p>
                            <p className="text-sm text-slate-500 mt-1">Ready to start something new?</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 gap-4">
                            {clientProjects.map((project) => (
                                <div
                                    key={project.$id}
                                    onClick={() => openProjectDetails(project.$id)}
                                    className="group relative bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800
                                    hover:border-indigo-500/30 transition-all duration-300 cursor-pointer overflow-hidden"
                                >
                                    {/* Hover Accent Glow */}
                                    <div className="absolute top-0 right-0 -mr-16 -mt-16 w-32 h-32 bg-indigo-500/5 blur-[50px] group-hover:bg-indigo-500/10 transition-colors" />

                                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                        <div className="flex items-center gap-4">
                                            <div
                                                className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm
                                ${project.status === "Completed" ? "bg-emerald-50 text-emerald-600" : "bg-indigo-50 text-indigo-600"}`}
                                            >
                                                {project.name.charAt(0)}
                                            </div>
                                            <div>
                                                <h4 className="font-semibold text-slate-900 dark:text-white text-lg group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                                                    {project.name}
                                                </h4>
                                                <div className="flex items-center gap-3 mt-1">
                                                    <span className="flex items-center text-xs text-slate-400">
                                                        <svg className="w-3.5 h-3.5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path
                                                                strokeLinecap="round"
                                                                strokeLinejoin="round"
                                                                strokeWidth="2"
                                                                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                                                            />
                                                        </svg>
                                                        Deadline {formatDeadline(project.time)}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Sophisticated Badge */}
                                        <div className="flex items-center gap-4">
                                            <span
                                                className={`px-4 py-1 text-[11px] font-bold uppercase tracking-wider rounded-lg border
                                ${project.status === "Completed"
                                        ? "bg-emerald-50/50 text-emerald-600 border-emerald-100"
                                        : project.status === "In Progress"
                                            ? "bg-blue-50/50 text-blue-600 border-blue-100"
                                            : "bg-amber-50/50 text-amber-600 border-amber-100"
                                    }`}
                                            >
                                                {project.status}
                                            </span>
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    openProjectDetails(project.$id);
                                                }}
                                                className="hidden md:block opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all p-2 text-slate-400 hover:text-indigo-600"
                                            >
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                                                </svg>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </Container>
    );
}

export default ClientDetails;
