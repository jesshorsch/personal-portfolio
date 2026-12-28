import { Button } from "@/components/ui/button"
import { useState, useEffect } from "react";

function Contact () {
    return (
        <div className = "min-h-screen relative text-white">
            <div className = "flex flex-col gap-50 pt-15">
                <h1 className = "flex ml-10 mt-20">
                    Contact
                </h1>
                <div className = "flex flex-col items-center gap-15">
                <Button className = "w-fit" size = "sm" variant="outline"
                onClick={() => window.location.href = "mailto:jessica.horsch@web.de"}>
                    
                    Send me an e-mail
                </Button>
                <Button className = "w-fit" size = "sm" variant="outline"
                onClick={() => window.open("https://ig.me/m/jesshoreshmusic", "_blank", "noopener")}>
                    Send me a DM on Instagram
                </Button>
                </div>
                
            </div>
        </div>
    )
}

export default Contact
