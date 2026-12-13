
import React, { useState } from "react";
import points from "../data/points.json";
import "./Map.css";

export default function Map({ visited, toggleVisited }) {
    const [selectedPoint, setSelectedPoint] = useState(null);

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

                    return (
                        <button
                            key={`${point.name}-${index}`}
                            className={`map-point ${
                                isVisited ? "visited" : ""
                            }`}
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

            <div className="map-stats">
                <span>
                    Odwiedzone: {points.filter(p =>
                        visited.includes(p.name)
                    ).length} / {points.length}
                </span>
            </div>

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
                            onClick={() => console.log(selectedPoint.name)}
                            onError={(e) => {
                                const img = e.currentTarget;
                                if (img.src.endsWith(".png")) {
                                    img.src = img.src.replace(".png", ".jpg");
                                    console.log("Próba załadowania JPG:", selectedPoint.name);
                                } else {
                                    console.error("Nie znaleziono zdjęcia:", selectedPoint.name);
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

                    </div>
                </div>
            )}

        </div>
    );
}
