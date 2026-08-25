import { TbHeartHandshake } from "react-icons/tb";
// import DarkMode from "./DarkMode";
import { Link } from "react-router-dom";
import Logo from "./Logo";
import { useSelector } from "react-redux";
import type { RootState } from "../store/store";
import { CiLogin } from "react-icons/ci";
import { BorderBeam } from "./ui/border-beam-search";

function Topbar() {
  
  const userStatus = useSelector((state:RootState)=> state.auth.status)
  const user = useSelector((state:RootState)=> state.auth.data)

  return (
    <div style={{position:'sticky', top:'0'}} className="z-20 relative h-16 flex items-center justify-between px-8 py-5 bg-(--zd5-color)/80 dark:bg-(--zdark-color) backdrop-blur-md border-b border-gray-200 dark:border-(--zdark-color)">
      
      {/* styling */}
      <div className="opacity-0 dark:opacity-25 absolute bottom-0 left-0 w-full h-[1.5px] bg-[linear-gradient(to_right,var(--zd11-color)_0%,var(--zd11-color)_35%,rgba(8,155,220,0.6)_85%,transparent_100%)]"></div> 
      {/* styling */}

      {/* Welcome */}
      {userStatus ?
        <BorderBeam size="sm" theme="auto">
          <div className="flex items-center gap-2 capitalize text-(--zd11-color) dark:text-(--zd5-color) px-4 py-1 rounded-full text-sm font-medium">
            <span>Welcome {user?.name}!</span>
            <TbHeartHandshake className="text-lg" />
          </div>
        </BorderBeam>
        :
        <Link to={'/'}>
          <Logo className="bg-(--zd10-color) text-(--zd11-color) dark:text-(--zd5-color) px-5 py-1 rounded-full dark:bg-transparent"/>
        </Link>
      }

      {/* Right Section */}
      <div className="flex items-center gap-4">

        {/* <div>
          <DarkMode />
        </div> */}
      {!userStatus &&
        <Link to='/sign-login' className="flex items-center gap-2 bg-(--top-welcm-bg) text-(--zd11-color) px-4 py-1 rounded-full text-sm font-medium">
          <span>Let's Start</span>
          <CiLogin className="text-lg" />
        </Link>
      }
      </div>
    </div>
  );
}

export default Topbar;
