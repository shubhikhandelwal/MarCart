import { useEffect, useState } from "react";
import Container from "../components/container";

const Home = () => {
    const [opacity, setOpacity] = useState("opacity-0");

    useEffect(() => {
        setTimeout(() => {
            setOpacity("opacity-100");
        }, 100);
    }, []);

    return (
        <Container>
            <div className={`bg-[#0f0e15] text-white min-h-screen w-full transition-opacity duration-1000 ease-out ${opacity}`}>
            
                <div id="hero" className="flex flex-col justify-center items-center w-full h-[55vh]">
                    <p className="text-7xl font-bold font-serif mt-[200px]">MARVEL CART</p>
                    <p className="text-xl text-[#ff7b7b] mt-2 font-serif">The Coding Community of JECRC Foundation</p>
                </div>

                
                <div id="home-section-text" className="w-full px-14 pt-24 pb-16 mt-[100px] leading-loose font-serif text-gray-300 text-lg text-center">
                    <p className="max-w-6xl mx-auto">
                    MARVEL CART — the official coding club of our college — is a dynamic platform dedicated to fostering innovation, collaboration, and continuous technical growth. From mastering Data Structures & Algorithms to exploring Web Development, App Development, Machine Learning, and more, we empower students through hands-on projects, competitive events, mentorship sessions, and industry-relevant workshops. With a strong focus on real-world problem solving and peer-to-peer learning, we aim to build a vibrant community of future-ready developers, critical thinkers, and tech leaders who will shape tomorrow’s digital world.
                    </p>
                </div>

            
                <div id="happy-coding" className="p-4 bg-gray-800 text-white rounded-md shadow-md w-full max-w-3xl mx-auto">
                    <p className="font-bold text-lg">Happy Coding!</p>
                    <div className="mt-2 p-4 bg-gray-900 rounded-md font-mono text-sm">
                        <p>try {'{'}innovate(){'}'} finally {'{'}debug{'}'};</p>
                    </div>
                </div>
            </div>
        </Container>
    );
};

export default Home;
