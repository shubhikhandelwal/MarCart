import { useEffect, useState } from "react";
import Container from "../components/container";

const events = [
    {
        title: "Clash Of Coders Ⅰ",
        description: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Est ullam modi totam rerum exercitationem distinctio incidunt adipisci vero asperiores, quod, quaerat beatae? Veniam quasi quia commodi voluptate repellendus quisquam assumenda? Lorem ipsum dolor, sit amet consectetur adipisicing elit. Possimus iure, atque assumenda fugiat perferendis delectus quibusdam voluptas ratione illo sed soluta animi minima eveniet dolore exercitationem quis saepe. Nam, delectus!"
    },
    {
        title: "Women In Tech",
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quo, iste? Suscipit similique maxime minus rem quas, sint deleniti corporis reprehenderit incidunt, numquam quidem. Magnam quidem et voluptate repudiandae temporibus id! Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugiat modi consectetur debitis commodi asperiores magni laboriosam, ducimus, nisi a incidunt voluptas adipisci nostrum necessitatibus ex ratione voluptate non architecto id."
    },
    {
        title: "Clash of Coders Ⅱ",
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Nostrum iure possimus nihil sit necessitatibus deserunt saepe veniam dolor rem. Velit cupiditate fuga incidunt maxime. Dignissimos sunt hic quas voluptatibus dolores?Lorem ipsum dolor sit amet consectetur adipisicing elit. Veniam, mollitia dolore sapiente amet velit, aliquid accusantium nisi hic explicabo accusamus id quo earum asperiores dicta? Beatae fugiat porro omnis perspiciatis"
    }
];

export default function Events() {
    const [opacity, setOpacity] = useState("opacity-0");
    
    useEffect(() => {
        setTimeout(() => {
            setOpacity("opacity-100");
        }, 100);
    }, []);
    

    return (
        <Container>
        <div className={`bg-[#0f0e15] text-white flex flex-col items-center min-h-screen px-6 py-10 transition-opacity duration-1000 ease-out ${opacity}`}>
            <h1 className="text-5xl font-extrabold">EVENTS</h1>
            <div className="w-16 h-1 bg-red-500 mx-auto mt-2 transition-transform transform scale-100 mb-10"></div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-6xl">
                {events.map((event, index) => (
                    <div key={index} className="bg-[#16151d] p-6 rounded-2xl border border-gray-700 shadow-lg transition-all duration-500 ease-in-out transform hover:scale-105 hover:shadow-red-500/50 hover:border-red-500">
                        <h2 className="text-2xl font-bold mb-2 text-white">{event.title}</h2>
                        <p className="text-gray-400">{event.description}</p>
                    </div>
                ))}
            </div>
        </div>
        </Container>
    );
}
