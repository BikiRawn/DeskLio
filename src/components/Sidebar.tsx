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
    <div style={{position:'sticky', top:'0'}} className="relative w-65 h-screen bg-(--side-barbg) text-gray-300 dark:bg-(--zdark-color) flex flex-col justify-between px-6 py-8">
      
      {/* styling */}
      <div className="opacity-0 dark:opacity-100 absolute right-0 inset-y-0 w-[1.5px] h-full bg-[linear-gradient(to_bottom,#089BDC_0%,#089BDC_35%,rgba(8,155,220,0.6)_85%,transparent_100%)]"></div>
      {/* styling */}

      <div>
        {/* Logo */}
        <div className="relative mb-10">
        <Link to={'/'}>
          <Logo/>
        </Link>
        </div>

        {/* Menu */}
        <div>
          <p className="text-xs uppercase tracking-wider text-(--side-bar-sce-text) mb-4">
            Main Menu
          </p>

          <div className="flex flex-col gap-2">
            {slideOptions.map((opt) => {
              const Icon = opt.icon;

              return (
                <NavLink key={opt.name} to={opt.path} className={({ isActive }) => `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${ isActive ? "bg-(--side-bar-option-active) text-(--zd5-color) shadow-md" : "hover:bg-(--side-bar-option-hover) hover:text-(--zd5-color)"}`}>
                  <Icon className="text-lg" />
                  {opt.name}
                </NavLink>
              );
            })}
          </div>
        </div>
      </div>
      
      {/* Profile */}
      <div className=" border-t border-gray-700 pt-3">
        <div ref={dropdownRef} className="relative flex items-center gap-3">
          <img
            src="https://testingbot.com/free-online-tools/random-avatar/300"
            alt="avatar"
            className="w-9 h-9 rounded-full object-cover"
          />

          <div onClick={() => setIsOpen((prev) => !prev)} className="w-full flex justify-between items-center capitalize gap-1 cursor-pointer text-sm font-medium text-gray-300 dark:text-(--zd5-color)">
            {user?.name}
            <IoIosArrowDown className={`transition-transform duration-200 ${ isOpen ? "rotate-180" : ""}`}/>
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
                onClick={handleLogOut} className="w-full z-99 absolute left-0 -top-17.5 bg-(--zd18-color) dark:bg-(--zd18-color) rounded-xl shadow-lg py-2">
                  <h1 className="w-full text-left flex justify-between items-center px-5 py-2 text-sm text-white font-medium hover:bg-(--zd19-color) rounded-lg transition">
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
