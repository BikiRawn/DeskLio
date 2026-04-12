import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import Container from '../layout/Container'
import { useSelector } from "react-redux";
import type { RootState } from "../store/store";
import dbAppwriteService from "../appwrite/appwriteDB";
import type { ProjectDocument } from "../type/type";

function ProjectDetails() {
    const { id } = useParams();
    const [loading, setLoading] = useState(true);
    const [project, setProject] = useState<ProjectDocument | null>(null);
    const [error, setError] = useState<string | null>(null);

    const authStatus = useSelector((state: RootState) => state.auth.status);
    const user = useSelector((state: RootState) => state.auth.data);
    const projectFromStore = useSelector((state: RootState) =>
        state.projects.data.find((item) => item.$id === id)
    );

    useEffect(() => {
        const loadProject = async () => {
            if (!id) {
                setError("Invalid project id");
                setLoading(false);
                return;
            }

            if (authStatus === null) return;

            if (!user) {
                setError("Please sign in to view project details");
                setLoading(false);
                return;
            }

            if (projectFromStore) {
                setProject(projectFromStore);
                setLoading(false);
                return;
            }

            try {
                setLoading(true);
                setError(null);

                const response = await dbAppwriteService.getDataById(id);

                if (response.userId !== user.$id) {
                    setError("Project not found");
                    return;
                }

                setProject(response);
            } catch (loadError) {
                console.log(loadError);
                setError("Project not found");
            } finally {
                setLoading(false);
            }
        };

        loadProject();
    }, [id, user, authStatus, projectFromStore]);

    const formatDate = (date: string) => {
        return new Date(date).toLocaleDateString('en-US', {
            month: 'long',
            day: 'numeric',
            year: 'numeric'
        });
    };

    if (loading) {
        return (
            <Container classname="flex justify-center items-center min-h-[60vh]">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-10 h-10 border-4 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin"></div>
                    <p className="text-slate-500 animate-pulse font-medium">Loading Project Details...</p>
                </div>
            </Container>
        );
    }

    if (error || !project) {
        return (
            <Container classname="flex justify-center items-center min-h-[60vh]">
                <p className="text-slate-500 font-medium">{error ?? "Project not found"}</p>
            </Container>
        );
    }

    return (
        <Container classname="py-12 px-6 lg:px-12">
            
            {/* Header Section */}
            <header className="max-w-7xl mx-auto mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div className="space-y-2">
                    <div className="flex items-center gap-2 mb-1">
                        <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
                        <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-slate-400">Project Workspace</span>
                    </div>
                    <h1 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
                        {project.name}
                    </h1>
                </div>
                
                {/* Refined Status Badge */}
                <div className={`px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-widest border transition-all duration-300
                    ${project.status === "Completed"
                        ? "bg-emerald-50/50 text-emerald-600 border-emerald-200/50 dark:bg-emerald-500/10 dark:border-emerald-500/20"
                        : "bg-indigo-50/50 text-indigo-600 border-indigo-200/50 dark:bg-indigo-500/10 dark:border-indigo-500/20"
                    }`}
                >
                    {project.status}
                </div>
            </header>

            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
                
                {/* 🔷 Left Column: Core Stats (The Glass Card) */}
                <div className="lg:col-span-3">
                    <section className="bg-white/50 dark:bg-slate-900/40 backdrop-blur-md rounded-[2.5rem] border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-100 dark:divide-slate-800">
                            {[
                                { label: "Project", value: project.name },
                                { label: "Client", value: project.client },
                                { label: "Status", value: project.status },
                                { label: "Deadline", value: formatDate(project.time) }
                            ].map((stat, i) => (
                                <div key={i} className="p-8 group hover:bg-white dark:hover:bg-slate-800/50 transition-all duration-300">
                                    <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-3">{stat.label}</p>
                                    <p className="text-lg font-semibold text-slate-900 dark:text-slate-100">{stat.value}</p>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>

                {/* 🔷 Main Content: Description */}
                {/* <div className="lg:col-span-2 space-y-8">
                    <section className="bg-white dark:bg-slate-900 p-10 rounded-3xl border border-slate-200/60 dark:border-slate-800/60 shadow-sm">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-500">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h7" /></svg>
                            </div>
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Detailed Overview</h3>
                        </div>
                        <p className="text-lg leading-relaxed text-slate-600 dark:text-slate-400 font-light">
                            {demoProject.description}
                        </p>
                    </section>
                </div> */}

                {/* 🔷 Sidebar: Action/Quick View */}
                {/* <div className="lg:col-span-1 space-y-6">
                    <section className="bg-linear-to-br from-indigo-600 to-violet-700 p-8 rounded-3xl text-white shadow-xl shadow-indigo-500/20">
                        <h4 className="text-sm font-bold uppercase tracking-widest opacity-80 mb-6">Delivery Progress</h4>
                        <div className="space-y-4">
                            <div className="flex justify-between items-end">
                                <span className="text-3xl font-bold">75%</span>
                                <span className="text-xs opacity-80 pb-1 italic">On track</span>
                            </div>
                            <div className="w-full bg-white/20 rounded-full h-2">
                                <div className="bg-white h-2 rounded-full w-[75%]" />
                            </div>
                            <p className="text-xs opacity-70 leading-relaxed pt-2">
                                Current phase: <span className="font-bold">UI Development</span>. 
                                Next milestone: Client Review on {formatDate(demoProject.deadline)}.
                            </p>
                        </div>
                    </section>

                    <button className="w-full py-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-all shadow-sm flex items-center justify-center gap-2">
                        <span>Edit Project</span>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                    </button>
                </div> */}

            </div>
        </Container>
    );
}

export default ProjectDetails;