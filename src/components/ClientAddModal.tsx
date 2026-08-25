import { useEffect, useRef, useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { useSelector } from "react-redux";
import type { RootState } from "../store/store";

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
      await onAddClient({
        ...data,
        userId: user.$id,
        userName: user.name ?? "Unknown",
      });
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
        className="cursor-pointer px-4 py-2 rounded-lg bg-primary hover:bg-primary/90 active:scale-97 text-primary-foreground text-sm font-medium shadow-md shadow-primary/30 transition-all"
        onClick={() => setModalOpen(true)}
      >
        + Add Client
      </button>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="fixed inset-0 z-40 bg-black/50 dark:bg-black/70 transition-opacity" />

          <div className="relative z-50 flex min-h-screen items-center justify-center px-4 py-6">
            <div
              ref={modalRef}
              className="w-full max-w-112.5 rounded-2xl bg-card p-7 text-left shadow-2xl"
            >
              <div className="mb-1 flex items-center justify-between">
                <h3 className="text-2xl font-bold text-foreground">
                  Add Client
                </h3>
                <button
                  type="button"
                  onClick={closeModal}
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  <svg
                    className="h-5 w-5"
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

              <p className="mb-7 text-sm text-muted-foreground">
                Enter client details to add them to your list.
              </p>

              <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
                <div>
                  <label className="text-sm font-semibold text-foreground">
                    Client Name
                  </label>
                  <input
                    {...register("name", { required: "Name is required" })}
                    placeholder="Jane Doe"
                    className="mt-2 w-full rounded-md border border-border/50 bg-transparent px-4 py-2 text-foreground placeholder:text-muted-foreground/50 outline-none focus:ring-1 focus:ring-primary/30 focus:border-primary/50 transition"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>
                  )}
                </div>

                <div>
                  <label className="text-sm font-semibold text-foreground">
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
                    placeholder="jane@company.com"
                    className="mt-2 w-full rounded-md border border-border/50 bg-transparent px-4 py-2 text-foreground placeholder:text-muted-foreground/50 outline-none focus:ring-1 focus:ring-primary/30 focus:border-primary/50 transition"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-semibold text-foreground">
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
                      placeholder="98765 43210"
                      className="mt-2 w-full rounded-md border border-border/50 bg-transparent px-4 py-2 text-foreground placeholder:text-muted-foreground/50 outline-none focus:ring-1 focus:ring-primary/30 focus:border-primary/50 transition"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-red-500">{errors.phone.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-foreground">
                      Project
                    </label>
                    <input
                      type="number"
                      {...register("project", { required: "Project is required" })}
                      placeholder="0"
                      className="mt-2 w-full rounded-md border border-border/50 bg-transparent px-4 py-2 text-foreground placeholder:text-muted-foreground/50 outline-none focus:ring-1 focus:ring-primary/30 focus:border-primary/50 transition"
                    />
                    {errors.project && (
                      <p className="mt-1 text-xs text-red-500">{errors.project.message}</p>
                    )}
                  </div>
                </div>

                <button
                  type="submit"
                  className="mt-1 w-full rounded-md bg-foreground px-5 py-2.5 font-semibold text-background transition hover:opacity-90"
                >
                  Save Client
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
}