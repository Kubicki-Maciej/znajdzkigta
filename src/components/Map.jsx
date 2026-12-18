
import React, { useState, useEffect } from "react";
import points from "../data/points.json";
import "./Map.css";

export default function Map({ visited, toggleVisited }) {
    const [selectedPoint, setSelectedPoint] = useState(null);

    const [incorrectPoints, setIncorrectPoints] = useState(() => {
        return JSON.parse(
            localStorage.getItem("incorrectPoints") || "[]"
        );
    });

    useEffect(() => {
        localStorage.setItem(
            "incorrectPoints",
            JSON.stringify(incorrectPoints)
        );
    }, [incorrectPoints]);

    const toggleIncorrectPoint = (pointName) => {
        setIncorrectPoints(prev => {
            if (prev.includes(pointName)) {
                return prev.filter(name => name !== pointName);
            }

            return [...prev, pointName];
        });
    };

    return (
        <div className="map-container">

            <div className="map-content">

                <img
                    src={`${process.env.PUBLIC_URL}/map.png`}
                    className="map-image"
                    alt="Mapa GTA"
                    onLoad={() => console.log("Mapa załadowana poprawnie")}
                    onError={() => console.error("BŁĄD ŁADOWANIA MAPY")}
                />

                {points.map((point, index) => {
                    const isVisited = visited.includes(point.name);
                    const isIncorrect = incorrectPoints.includes(point.name);

                    return (
                        <button
                            key={`${point.name}-${index}`}
                            className={`map-point ${
                                isVisited ? "visited" : ""
                            } ${isIncorrect ? "incorrect" : ""}`}
                            style={{
                                left: `${point.x / 2048 * 100}%`,
                                top: `${point.y / 2048 * 100}%`
                            }}
                            onClick={() => setSelectedPoint(point)}
                            title={point.name}
                        />
                    );
                })}

            </div>

            
            {/* modal */}
            {selectedPoint && (
                <div
                    className="modal-overlay"
                    onClick={() => setSelectedPoint(null)}
                >
                    <div
                        className="modal"
                        onClick={e => e.stopPropagation()}
                    >

                        <button
                            className="modal-close"
                            onClick={() => setSelectedPoint(null)}
                        >
                            ×
                        </button>

                        <h2>{selectedPoint.name}</h2>

                        <img
                            src={`${process.env.PUBLIC_URL}/images/${selectedPoint.name}`}
                            alt={selectedPoint.name}
                            className="modal-image"
                            onError={(e) => {
                                const img = e.currentTarget;

                                if (img.src.endsWith(".png")) {
                                    img.src = img.src.replace(".png", ".jpg");
                                } else {
                                    img.style.display = "none";
                                }
                            }}
                        />

                        <div className="modal-info">
                            <p>X: {selectedPoint.x}</p>
                            <p>Y: {selectedPoint.y}</p>
                            <p>Lokalizacja: {selectedPoint.location}</p>
                            <p>Score: {selectedPoint.score?.toFixed(4)}</p>
                        </div>

                        <button
                            className={`visit-button ${
                                visited.includes(selectedPoint.name)
                                    ? "already-visited"
                                    : ""
                            }`}
                            onClick={() =>
                                toggleVisited(selectedPoint.name)
                            }
                        >
                            {visited.includes(selectedPoint.name)
                                ? "✓ Odwiedzone (cofnij)"
                                : "Oznacz jako odwiedzone"}
                        </button>

                        <button
                            className={`incorrect-button ${
                                incorrectPoints.includes(selectedPoint.name)
                                    ? "incorrect-active"
                                    : ""
                            }`}
                            onClick={() =>
                                toggleIncorrectPoint(selectedPoint.name)
                            }
                        >
                            {incorrectPoints.includes(selectedPoint.name)
                                ? "✓ Błędna pozycja (cofnij)"
                                : "⚠ Zgłoś błędną pozycję"}
                        </button>

                    </div>
                </div>
            )}

        </div>
    );
}
