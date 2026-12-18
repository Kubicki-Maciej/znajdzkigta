
import React, { useState, useEffect } from "react";

import Navbar from "./components/Navbar";
import Map from "./components/Map";
import Locations from "./components/Locations";
import IncorrectPoints from "./components/IncorrectPoints/IncorrectPoints";

import "./App.css";

function App() {
    const [activeTab, setActiveTab] = useState("map");

    // Wczytywanie odwiedzonych punktów
    const [visited, setVisited] = useState(() => {
        try {
            const saved = localStorage.getItem("visitedPoints");
            return saved ? JSON.parse(saved) : [];
        } catch {
            return [];
        }
    });

    // Zapisywanie do localStorage
    useEffect(() => {
        localStorage.setItem(
            "visitedPoints",
            JSON.stringify(visited)
        );
    }, [visited]);

    // Zmiana statusu punktu
    const toggleVisited = (name) => {
        setVisited(prev =>
            prev.includes(name)
                ? prev.filter(item => item !== name)
                : [...prev, name]
        );
    };

    return (
        <div className="app">

            <Navbar
                activeTab={activeTab}
                setActiveTab={setActiveTab}
            />

            <main className="app-content">

                {activeTab === "map" && (
                    <Map
                        visited={visited}
                        toggleVisited={toggleVisited}
                    />
                )}

                {activeTab === "locations" && (
                    <Locations
                        visited={visited}
                        toggleVisited={toggleVisited}
                    />
                )}
            </main>

        </div>
    );
}

export default App;
