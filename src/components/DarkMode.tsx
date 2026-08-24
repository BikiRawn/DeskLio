import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { SolarSwitch } from "./ui/animated-theme-toggle";

function DarkMode() {

    const [isDark, setIsdark] = useState<boolean>(false)

    useEffect(()=>{
        const currentMode = document.documentElement.classList.contains('dark');
        setIsdark(currentMode)
    },[])

    const swithcMode = () => {
        document.documentElement.classList.toggle('dark')
        setIsdark((prev) => !prev)
    }

    return (
        <Button
            onClick={swithcMode}
            variant="outline"
            className="cursor-pointer px-2.5 rounded-full border-[#333333]/40 text-[#111111]"
        >
            <SolarSwitch isDark={!isDark} />
        </Button>
    )
}

export default DarkMode
