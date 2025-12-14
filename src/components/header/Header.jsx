import React from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

function Header() {
    const Items = [
        { name: "Home", slug: "/" },
        { name: "About", slug: "/about" },
        { name: "Events", slug: "/events" },
        { name: "Roadmaps", slug: "/roadmaps" },
    ];


    const navigate = useNavigate();

    return (
        <header className="bg-[#0f0e15] text-white shadow-lg sticky top-0 mt-0 w-screen overflow-x-hidden">
            <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

                <Link to="/" className="text-sm font-bold">LOGO</Link>

                <nav>
                    <ul className="flex gap-9 font-serif text-lg">
                        {Items.map((item) => (
                            <li key={item.name} className="hover:text-[#ff7b7b] transition duration-200">
                                <Link to={item.slug}>{item.name}</Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                <button
                    onClick={() => {
                        navigate("/signup"); 
                    }}
                    className="px-4 py-2 text-lg hover:bg-[#ff7b7b] rounded-xl text-white font-semibold transition duration-200 font-serif"
                >
                    SIGNUP
                </button>
            </div>
        </header>
    );
}

export default Header;
