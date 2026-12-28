import { useState } from "react";
import SocialLinks from './SocialLinks';

const links = [
    {id: "about", text: "About"},
    {id: "recent-projects", text: "Recent Projects"},
    {id: "collaborations", text: "Collaborations"},
    {id: "contact", text: "Contact"},

]
function Navbar() {
    return (
        <>
        
        <nav className = "flex items-center justify-center bg-transparent text-white fixed top-0 left-0 w-full z-50 py-4">
            <ul className = "flex w-full justify-between max-w-3xl">
                {links.map((link) => (
                    <li key={link.id}>
                        <a
                        href={`#${link.id}`}
                        className="  hover:text-[#FA8072] hover:border-[#FA8072] transition-colors duration-300 hover:underline decoration-1 underline-offset-8 decoration-transparent  hover:decoration-white transition-colors duration-500">
                        {link.text}
                        </a>

                    </li>
                ))}
            </ul>

            
        </nav>
        <SocialLinks />
        </>
    )
}

export default Navbar;