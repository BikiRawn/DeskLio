import { NavLink ,Link } from "react-router-dom";
import { TbLayoutDashboard } from "react-icons/tb";
import { RiUser4Line } from "react-icons/ri";
import { GoProjectSymlink } from "react-icons/go";
import type { IconType } from "react-icons";
import { RxExit } from "react-icons/rx";
import { IoIosArrowDown } from "react-icons/io";
import Logo from "./Logo";
import { clearInfo } from "../store/authSlice";
import appwriteService from "../appwrite/appwrite";
import type { RootState, AppDispatch } from "../store/store";
import { useDispatch, useSelector } from "react-redux";
import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {AnimatePresence, motion} from 'motion/react'
import { cn } from "../layout/utils";

type SlideOption = {
  name: string;
  path: string;
  icon: IconType;
};

function Sidebar() {
  const slideOptions: SlideOption[] = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: TbLayoutDashboard,
    },
    {
      name: "Clients",
      path: "/clients",
      icon: RiUser4Line,
    },
    {
      name: "Projects",
      path: "/projects",
      icon: GoProjectSymlink,
    },
  ];

  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate()
  const dispatch = useDispatch<AppDispatch>()
  const user = useSelector((state:RootState)=> state.auth.data)


   const handleLogOut = async () => {
      try {
        await appwriteService.logout()
        dispatch(clearInfo())
        navigate('/')
      } catch (error) {
        console.log(`Error From Logout ${error}`);
      }finally{
        navigate('/')
      }
    }

    // Close on outside click
    useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
        if (
          dropdownRef.current &&
          !dropdownRef.current.contains(event.target as Node)
        ) {
          setIsOpen(false);
        }
      };

      document.addEventListener("mousedown", handleClickOutside);
      return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

  return (
    <div style={{position:'sticky', top:'0'}} className="relative w-65 h-screen bg-card/50 dark:bg-card border-r border-border/50 flex flex-col justify-between p-3">

      <div>
        {/* Logo */}
        <div className="px-2.5 py-2 mb-4">
          <Link to={'/'}>
            <Logo/>
          </Link>
        </div>

        {/* Menu */}
        <div className="flex flex-col gap-0.5">
          <span className="px-2.5 mb-1 text-[11px] font-semibold tracking-wider text-muted-foreground/50 uppercase">
            Main Menu
          </span>

          <div className="flex flex-col gap-0.5">
            {slideOptions.map((opt) => {
              const Icon = opt.icon;

              return (
                <NavLink
                  key={opt.name}
                  to={opt.path}
                  className={({ isActive }) => cn(
                    "group flex items-center gap-2.5 px-2.5 py-[7px] rounded-[6px] text-[13px] tracking-wide transition-all duration-200 select-none",
                    isActive
                      ? "bg-black/5 dark:bg-white/10 text-foreground font-medium"
                      : "text-muted-foreground hover:bg-black/5 dark:hover:bg-white/5 hover:text-foreground/90"
                  )}
                >
                  {({ isActive }) => (
                    <>
                      <Icon className={cn(
                        "text-[16px] transition-colors",
                        isActive ? "text-foreground" : "text-muted-foreground/70 group-hover:text-foreground/70"
                      )} />
                      {opt.name}
                    </>
                  )}
                </NavLink>
              );
            })}
          </div>
        </div>
      </div>

      {/* Profile */}
      <div className="mt-auto pt-4 pb-2 border-t border-border/50">
        <div ref={dropdownRef} className="relative flex items-center gap-3 px-2.5">
          <img
            src="https://testingbot.com/free-online-tools/random-avatar/300"
            alt="avatar"
            className="w-8 h-8 rounded-full object-cover"
          />

          <div onClick={() => setIsOpen((prev) => !prev)} className="w-full flex justify-between items-center capitalize gap-1 cursor-pointer text-[13px] font-medium text-foreground/90">
            {user?.name}
            <IoIosArrowDown className={cn("text-muted-foreground/60 transition-transform duration-200", isOpen && "rotate-180")}/>
          </div>

          {/* Dropdown */}
          <AnimatePresence>
              {isOpen && (
                <motion.div
                key='dropdown'
                initial={{ opacity: 0, y: 15}}
                animate={{ opacity: 1, y: 0}}
                exit={{ opacity: 0, y: 15}}
                transition={{ duration: 0.2 }}
                onClick={handleLogOut} className="w-full z-99 absolute left-0 -top-16 bg-card border border-border/50 rounded-lg shadow-xl py-1">
                  <h1 className="w-full text-left flex justify-between items-center px-3 py-2 mx-1 text-[13px] text-foreground/80 font-medium rounded-md transition-colors cursor-pointer">
                    Logout
                    <RxExit/>
                  </h1>
                </motion.div>
              )}
            </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

export default Sidebar;
