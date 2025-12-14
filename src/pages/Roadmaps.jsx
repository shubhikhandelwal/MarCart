import { useEffect, useState } from "react";
import React from "react";
import Container from "../components/container";
import photo from '../assets/photo.webp';
import { Link } from "react-router-dom";

const roadmaps = [
    { id: 1, image: photo, title: "Web Development Roadmap", path: "/roadmaps/web-development" },
    { id: 2, image: photo, title: "DSA Roadmap", path: "/roadmaps/dsa" },
    { id: 3, image: photo, title: "App Development Roadmap", path: "/roadmaps/app-development" },
    { id: 4, image: photo, title: "AI/ML Roadmap", path: "/roadmaps/ai-ml" },
    { id: 5, image: photo, title: "Cybersecurity Roadmap", path: "/roadmaps/cybersecurity" },
    { id: 6, image: photo, title: "DevOps Roadmap", path: "/roadmaps/devops" },
];

export default function Roadmaps() {
    const [opacity, setOpacity] = useState("opacity-0");

    useEffect(() => {
        setTimeout(() => {
            setOpacity("opacity-100");
        }, 100);
    }, []);

    return (
        <Container>
        <div className={`bg-[#0f0e15] text-white flex items-center justify-center min-h-screen px-6 transition-opacity duration-1000 ease-out ${opacity}`}>
            <div className="text-center">
                <h1 className="text-5xl font-bold">Roadmaps</h1>
                <div className="w-16 h-1 bg-red-500 mx-auto mt-2 mb-8"></div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-32 mb-10">
                    {roadmaps.map((roadmap) => (
                        <Link to={roadmap.path} key={roadmap.id}>
                            <div className="w-80 h-auto bg-black p-4 rounded-xl shadow-lg transition-all hover:shadow-[0_0_40px] hover:shadow-red-500 hover:scale-105 cursor-pointer">
                                <img src={roadmap.image} alt={roadmap.title} className="rounded-md" />
                                <h2 className="text-lg font-bold mt-4">{roadmap.title}</h2>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
        </Container>
    );
}
