import { useEffect, useRef, useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { useSelector } from "react-redux";
import type { RootState } from "../store/store";
import clientDBservice from "../appwrite/appwriteCLT";

  type ClientFormValues = {
    name: string;
    email: string;
    phone: string;
    project: string;
    userId?:string,
    userName?:string
  };

interface ClientAddModalProps {
  onAddClient: (data: ClientFormValues) => void | Promise<void>;
}

export default function ClientAddModal({ onAddClient }: ClientAddModalProps) {
  
  const [isModalOpen, setModalOpen] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);

  const { register, handleSubmit, reset, formState: { errors },} = useForm<ClientFormValues>()
  const user = useSelector((state:RootState)=> state.auth.data)
  const onSubmit:SubmitHandler<ClientFormValues> = async (data) => {
    if (!user?.$id) {
      console.log("User not logged in");
      return;
    }

    try {
      const clientInfo = await clientDBservice.createData({
        name: data.name,
        email: data.email,
        phone: data.phone,
        project: data.project,
        userId: user.$id,
        userName: user.name ?? "Unknown",
      })

      await onAddClient(clientInfo);
      console.log(clientInfo);
      reset();
      setModalOpen(false);

    } catch (error) {
      console.log(error) 
    }
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
        setModalOpen(false);
      }
    };

    if (isModalOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isModalOpen]);

  const closeModal = () => {
    setModalOpen(false);
    reset();
  };

  return (
    <>
      <button
        className="cursor-pointer px-4 py-2 rounded-lg bg-(--zd11-color) dark:bg-(--zd5-color) hover:bg-(--zd11a-color) dark:hover:bg-(--zd10-color) active:scale-97 text-(--zd5-color) dark:text-(--zd11-color) text-sm font-medium shadow-md shadow-[#155DFC]/30 dark:shadow-(--zd5-color)/30 transition-all"
        onClick={() => setModalOpen(true)}
      >
        + Add Client
      </button>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="fixed inset-0 z-40 bg-gray-900/50 dark:bg-black/70 transition-opacity" />

          <div className="relative z-50 flex min-h-screen items-center justify-center px-4 py-6">
            <div
              ref={modalRef}
              className="w-full max-w-lg rounded-2xl bg-white p-6 text-left shadow-2xl dark:bg-(--zd11-color)"
            >
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                  Add Client
                </h3>
                <button
                  type="button"
                  onClick={closeModal}
                  className="text-gray-400 transition-colors hover:text-gray-600 dark:hover:text-gray-300"
                >
                  <svg
                    className="h-6 w-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>

              <p className="mb-6 text-sm text-gray-600 dark:text-(--zd5-color)">
                Enter client details to add them to your list.
              </p>

              <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Client Name
                  </label>
                  <input
                    {...register("name", { required: "Name is required" })}
                    placeholder="Client name"
                    className="mt-1 w-full rounded-lg border border-gray-200 bg-white p-3 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500 dark:border-zinc-600 dark:bg-zinc-800 dark:text-white"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>
                  )}
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Email
                  </label>
                  <input
                    {...register("email", {
                      required: "Email is required",
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: "Invalid email",
                      },
                    })}
                    placeholder="Clients email"
                    className="mt-1 w-full rounded-lg border border-gray-200 bg-white p-3 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500 dark:border-zinc-600 dark:bg-zinc-800 dark:text-white"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>
                  )}
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Phone
                  </label>
                  <input
                    type="tel"
                    {...register("phone", {
                      required: "Phone is required",
                      pattern: {
                        value: /^[0-9]{10}$/,
                        message: "Enter valid 10 digit number",
                      },
                    })}
                    placeholder="Clients number"
                    className="mt-1 w-full rounded-lg border border-gray-200 bg-white p-3 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500 dark:border-zinc-600 dark:bg-zinc-800 dark:text-white"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs text-red-500">{errors.phone.message}</p>
                  )}
                </div>
                
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Project
                  </label>
                  <input
                    type="number"
                    {...register("project", { required: "Project is required" })}
                    placeholder="Client project"
                    className="mt-1 w-full rounded-lg border border-gray-200 bg-white p-3 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500 dark:border-zinc-600 dark:bg-zinc-800 dark:text-white"
                  />
                  {errors.project && (
                    <p className="mt-1 text-xs text-red-500">{errors.project.message}</p>
                  )}
                </div>

                <div className="mt-2 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="rounded-lg border border-gray-300 bg-white px-5 py-2.5 font-medium text-gray-700 transition hover:bg-gray-50 dark:border-zinc-600 dark:bg-zinc-800 dark:text-gray-200 dark:hover:bg-zinc-700"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="rounded-lg bg-[#155DFC] px-5 py-2.5 font-semibold text-white transition hover:bg-[#0F4CD7]"
                  >
                    Save Client
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
}