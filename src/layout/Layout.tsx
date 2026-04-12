import { Outlet } from "react-router-dom"
import Sidebar from "../components/Sidebar"
import Topbar from "../components/Topbar"
import { useSelector } from "react-redux"
import type { RootState } from "../store/store"
import Footer from "../components/Footer"
import {AnimatePresence, motion} from 'motion/react'
function Layout() {

    const userStatus = useSelector((state:RootState)=> state.auth.status)

    return (

        <div className="min-h-screen flex flex-col">
            <div className="flex flex-1 min-h-0">
                    {/* Side Bar */}
                    <AnimatePresence>
                        {userStatus && 
                        <motion.div
                        key='sidebar'
                        initial={{opacity:0 , x:-80}}
                        animate={{opacity:1, x:0}}
                        transition={{type: "spring", stiffness: 120, damping: 20 }}
                        >
                            <Sidebar />
                        </motion.div>}
                    </AnimatePresence>
                <div className="flex flex-col flex-1 min-h-0">
                    {/* Top Bar */}
                    <AnimatePresence>
                        <motion.div
                        initial={{opacity:0 , y:-40}}
                        animate={{opacity:1, y:0}}
                        transition={{delay: 0.1, duration: 0.25}}
                        >
                            <Topbar />
                        </motion.div>
                    </AnimatePresence>
                    <div className="flex-1 overflow-y-auto">
                        {/* Page content */}
                        <AnimatePresence>
                            <motion.div
                            initial={{opacity:0}}
                            animate={{opacity:1}}
                            transition={{ delay: 0.9, duration: 0.3 }}
                            >
                                <Outlet />
                            </motion.div>
                        </AnimatePresence>
                    </div>
                    <Footer />
                </div>
            </div>
        </div>
    )
}

export default Layout
