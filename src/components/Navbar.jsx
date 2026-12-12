
import React from "react";
import "./Navbar.css";

export default function Navbar({ activeTab, setActiveTab }) {
    return (
        <nav className="navbar">

            <div className="navbar-brand">
                <span className="navbar-logo">4LifeMap</span>
            </div>

            <div className="navbar-links">

                <button
                    className={activeTab === "map" ? "active" : ""}
                    onClick={() => setActiveTab("map")}
                >
                    🗺️ Mapa
                </button>

                <button
                    className={activeTab === "locations" ? "active" : ""}
                    onClick={() => setActiveTab("locations")}
                >
                    📍 Lokalizacje
                </button>

            </div>

        </nav>
    );
}
