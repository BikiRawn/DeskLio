import { useState } from "react";
import Input from "./Input";
import { useForm, type SubmitHandler } from "react-hook-form";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../store/store";
import { setUserInfo } from "../store/authSlice";
import { useNavigate } from "react-router-dom";
import appwriteService from "../appwrite/appwrite";

type LoginFormData = {
  email: string
  password: string
}

type SignupFormData = {
  name: string
  email: string
  password: string
}

const fieldClassName =
  "w-full px-4 py-3 rounded-lg bg-gray-50 dark:bg-[#151517] border border-gray-200 dark:border-white/10 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-white/30 outline-none transition-all duration-200 focus:border-gray-300 dark:focus:border-white/30 focus:ring-2 focus:ring-gray-200 dark:focus:ring-white/10 text-sm";

const labelClassName = "block mb-2 text-xs font-medium uppercase tracking-wide text-gray-500 dark:text-white/50";

function Spinner() {
  return (
    <div className="h-5 w-5 animate-spin rounded-full border-2 border-solid border-white/40 dark:border-black/40 border-r-transparent" />
  );
}

export default function SignUpLogin() {
  const [loading, setLoading] = useState(false)
  const [isLogin, setIsLogin] = useState(true);
  const [authError, setAuthError] = useState<string | null>(null)
  const dispatch = useDispatch<AppDispatch>()
  const navigate = useNavigate()

  const signupForm = useForm<SignupFormData>()
  const loginForm = useForm<LoginFormData>()

  const handleSignup:SubmitHandler<SignupFormData> = async (data) => {
    try {
      setLoading(true)
      setAuthError(null)
      await appwriteService.createAccount(data)
      const user = await appwriteService.getCurrentUser()

      if (user) {
        dispatch(setUserInfo(user))
        navigate("/dashboard")
      }
    } catch (error) {
      console.log(`Error From Sign up ${error}`);
      setAuthError(error instanceof Error ? error.message : 'Failed to create account')
    }finally{
      setLoading(false)
    }
  }

  const handleLogin:SubmitHandler<LoginFormData> = async (data) => {
    try {
      setLoading(true)
      setAuthError(null)
      await appwriteService.login(data)
      const user = await appwriteService.getCurrentUser()

      if (user) {
        dispatch(setUserInfo(user))
        navigate("/dashboard")
      }
    } catch (error) {
      console.log(`Error From Login ${error}`);
      setAuthError(error instanceof Error ? error.message : 'Failed to log in')
    }finally{
      setLoading(false)
    }
  }


  return (
    <div className="relative w-full min-h-screen flex flex-col lg:flex-row bg-white dark:bg-[#050505] overflow-hidden">

      {/* Left Authentication Panel */}
      <div className="relative z-10 w-full lg:w-[47%] flex items-center justify-center px-6 py-16 sm:px-10 lg:px-16">
        <div className="w-full max-w-md rounded-2xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-[#09090B] px-8 py-10 sm:px-10 sm:py-12">
          <h2 className="text-3xl font-semibold tracking-tight text-gray-900 dark:text-white mb-8">
            {isLogin ? "Welcome Back" : "Create an account"}
          </h2>

          {authError && (
            <p className="mb-5 rounded-lg border border-red-200 dark:border-red-500/20 bg-red-50 dark:bg-red-500/10 px-4 py-2.5 text-sm text-red-600 dark:text-red-400">
              {authError}
            </p>
          )}

          {!isLogin ? (
            <form onSubmit={signupForm.handleSubmit(handleSignup)} className="flex flex-col gap-5">
              <div>
                <label className={labelClassName}>Full Name</label>
                <Input
                  type="text"
                  placeholder="Enter your name"
                  {...signupForm.register("name",{required:'Name is required'})}
                  error={signupForm.formState.errors.name?.message}
                  className={fieldClassName}
                />
              </div>

              <div>
                <label className={labelClassName}>Email</label>
                <Input
                  type="text"
                  placeholder="Enter your email"
                  {...signupForm.register("email", {
                    required:'Email is required',
                    pattern:{
                      value:/^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message:"Enter a valid email address"
                    }
                  })}
                  error={signupForm.formState.errors.email?.message}
                  className={fieldClassName}
                />
              </div>

              <div>
                <label className={labelClassName}>Password</label>
                <Input
                  type="password"
                  placeholder="••••••••"
                  {...signupForm.register("password", {
                    required:'Password is required',
                    minLength:{
                      value:8,
                      message:"Password must be at least 8 characters"
                    }
                  })}
                  error={signupForm.formState.errors.password?.message}
                  className={fieldClassName}
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="cursor-pointer mt-3 w-full bg-gray-900 hover:bg-gray-800 dark:bg-white dark:hover:bg-white/90 disabled:opacity-70 transition-all duration-200 py-3.5 rounded-lg text-white dark:text-black font-semibold active:scale-[0.98]"
              >
                {loading ? (
                  <div className="flex justify-center items-center gap-3">
                    <Spinner />
                    <span className="text-sm">Loading content...</span>
                  </div>
                ) : (
                  'Create Account'
                )}
              </button>
            </form>
          ) : (
            <form onSubmit={loginForm.handleSubmit(handleLogin)} className="flex flex-col gap-5">
              <div>
                <label className={labelClassName}>Email</label>
                <Input
                  type="text"
                  placeholder="Enter your email"
                  {...loginForm.register("email", {
                    required:'Email is required',
                    pattern:{
                      value:/^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message:"Enter a valid email address"
                    }
                  })}
                  error={loginForm.formState.errors.email?.message}
                  className={fieldClassName}
                />
              </div>

              <div>
                <label className={labelClassName}>Password</label>
                <Input
                  type="password"
                  placeholder="••••••••"
                  {...loginForm.register("password", {required:'Password is required'})}
                  error={loginForm.formState.errors.password?.message}
                  className={fieldClassName}
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="cursor-pointer mt-3 w-full bg-gray-900 hover:bg-gray-800 dark:bg-white dark:hover:bg-white/90 disabled:opacity-70 transition-all duration-200 py-3.5 rounded-lg text-white dark:text-black font-semibold active:scale-[0.98]"
              >
                {loading ? (
                  <div className="flex justify-center items-center gap-3">
                    <Spinner />
                    <span className="text-sm">Loading content...</span>
                  </div>
                ) : (
                  'Login to Dashboard'
                )}
              </button>
            </form>
          )}

          <p className="text-gray-500 dark:text-white/40 text-center mt-8 text-sm">
            {isLogin ? "Don't have an account?" : "Already have an account?"}
            <button
              type="button"
              className="ml-2 text-gray-900 dark:text-white font-medium cursor-pointer hover:underline underline-offset-4"
              onClick={() => {
                setIsLogin(!isLogin)
                setAuthError(null)
              }}
            >
              {isLogin ? "Sign Up" : "Login"}
            </button>
          </p>
        </div>
      </div>

      {/* Right Brand / Editorial Panel */}
      <div
        className="hidden lg:flex relative lg:w-[53%] items-center px-16 overflow-hidden border-l border-gray-200 dark:border-white/5
        bg-[repeating-linear-gradient(90deg,rgba(0,0,0,0.05)_0px,rgba(0,0,0,0.05)_1px,transparent_1px,transparent_64px)]
        dark:bg-[repeating-linear-gradient(90deg,rgba(255,255,255,0.05)_0px,rgba(255,255,255,0.05)_1px,transparent_1px,transparent_64px)]"
      >
        {/* Profile / brand blurb */}
        <div className="absolute top-16 left-16 flex items-center gap-3">
          <div className="h-9 w-9 rounded-full bg-gray-100 dark:bg-white/10 border border-gray-200 dark:border-white/10 flex items-center justify-center text-xs font-semibold text-gray-700 dark:text-white/80">
            DL
          </div>
          <div>
            <p className="text-sm font-medium text-gray-800 dark:text-white/80">DeskLio</p>
            <p className="text-xs text-gray-400 dark:text-white/40">Workspace for builders</p>
          </div>
        </div>

        {/* Editorial quote */}
        <p className="max-w-lg text-4xl xl:text-5xl font-light leading-[1.15] text-gray-900/90 dark:text-white/90">
          Great products are built with clarity, intention, and attention to every detail.
        </p>
      </div>
    </div>
  );
}
