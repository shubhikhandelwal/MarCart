import { useEffect, useState } from "react";
import React from "react";
import {Link} from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLinkedin } from '@fortawesome/free-brands-svg-icons';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons';
import Container from "../components/container";

const facultyCoordinators = [
    { id: 1, name: "Dr. Ruchi Sharma", image: "https://via.placeholder.com/100", linkedin: "https://www.linkedin.com/in/ruchisharma2k6?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app", email: "ruchisharma.ai@jecrc.ac.in" },
    { id: 2, name: "Dr. Geerija Lavania", image: "https://via.placeholder.com/100", linkedin: "https://www.linkedin.com/in/geerija-lavania-ab5b561b8?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app", email: "geerijalavania.cse@jecrc.ac.in" },
];

const coordinators = [
    { id: 1, name: "Tushar Bansal", image: "https://via.placeholder.com/100", linkedin: "https://www.linkedin.com/in/tushar-bansal-3325511b5?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app", email: "#" },
    { id: 2, name: "Heena Kangtani", image: "https://via.placeholder.com/100", linkedin: "https://www.linkedin.com/in/heena-kangtani-35327b295?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app", email: "#" },
];

const CoordinatorCard = ({ name, image, linkedin, email }) => (
    <div className="relative bg-gray-800 rounded-lg shadow-lg p-6 w-72 text-center transition-all duration-300 transform hover:scale-105 hover:shadow-red-500/50">
        <div className="absolute -top-12 left-1/2 transform -translate-x-1/2">
            <img src={image} alt={name} className="w-24 h-24 rounded-full border-4 border-gray-700 hover:border-red-500 transition-all duration-300" />
        </div>
        <div className="mt-12">
            <h3 className="text-xl font-semibold">{name}</h3>
            <p className="text-gray-400 italic mt-1 hover:text-red-500 transition-colors duration-300">
                <Link to={linkedin} className="text-gray-400 hover:text-red-500 text-xl transition-transform transform hover:scale-110">
                    <FontAwesomeIcon icon={faLinkedin} />
                </Link>
                <Link to={`mailto ${email}`} className="text-gray-400 hover:text-red-500 text-xl transition-transform transform hover:scale-110 ml-3">
                <FontAwesomeIcon icon={faEnvelope} />
                </Link>
            </p>
        </div>
    </div>
);

export default function About() {
    const [opacity, setOpacity] = useState("opacity-0");

    useEffect(() => {
        setTimeout(() => {
            setOpacity("opacity-100");
        }, 100);
    }, []);

    return (
        <Container>
        <div className={`bg-[#0f0e15] text-white flex flex-col items-center min-h-screen px-6 py-10 transition-opacity duration-1000 ease-out ${opacity}`}>
            <div className="max-w-5xl text-center">
                <h1 className="text-5xl font-bold">ABOUT</h1>
                <div className="w-16 h-1 bg-red-500 mx-auto mt-2 mb-6"></div>
                <p className="w-full max-w-4xl mx-auto px-6 pt-24 pb-16 leading-loose font-serif text-gray-300 text-lg text-center">
                    MARVEL CART began in November 2023, sparked by a simple discussion that Dr. Ruchi Sharma had with our Principal Sir on how to foster year-round competitiveness among first-year students through exciting competitions and big rewards. While teaching PPS to first years, she got the idea — why not start with C?
                    This led to a collaboration with Prof. Geerija Lavania, and soon after, Mr. Rohit Pareek, a C language champ and natural mentor, joined the initiative. Inspired by his teaching, the mentorship model was born.
                    We started as a 5-member team from AI&DS, gradually expanding as passionate mentors from other branches joined in. With growing momentum, we launched COC 1 (Clash of Coders) and pitched the broader vision to our Director Sir — to make this club the tech brand of JECRC.
                    Today, MARVEL CART is more than a club — it's a thriving, inclusive coding community.
                </p>
            </div>

            <Section title="Faculty Coordinators" data={facultyCoordinators} />
            <Section title="Coordinators" data={coordinators} />
        </div>
        </Container>
    );
}

const Section = ({ title, data }) => (
    <div className="mt-16 text-center">
        <h2 className="text-3xl font-extrabold uppercase tracking-wide text-gray-300 mb-1">{title}</h2>
        <div className="w-16 h-1 bg-red-500 mx-auto mt-2"></div>
        <div className="flex flex-wrap justify-center gap-10 mt-10">
            {data.map((coordinator) => (
                <CoordinatorCard key={coordinator.id} {...coordinator} />
            ))}
        </div>
    </div>
);

