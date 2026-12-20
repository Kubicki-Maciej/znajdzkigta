
import React, { useState, useEffect } from "react";

import points from "../data/points.json";
import "./Map.css";

import { useMapPointSize } from "../hooks/useMapPointSize";
import { useMapNavigation } from "../hooks/useMapNavigation";

export default function Map({ visited, toggleVisited }) {
    const [selectedPoint, setSelectedPoint] = useState(null);

    const {
        size,
        increase,
        decrease
    } = useMapPointSize(10);

    const {
        viewportRef,
        zoom,
        position,
        handleWheel,
        handlePointerDown,
        handlePointerMove,
        handlePointerUp,
        zoomIn,
        zoomOut,
        resetView,
        isDragging
    } = useMapNavigation();

    // Błędne punkty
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

            {/* Górny panel */}
            <div className="map-toolbar">

                <div className="map-point-controls">
                    <button onClick={increase}>
                        Punkt +
                    </button>

                    <button onClick={decrease}>
                        Punkt −
                    </button>
                </div>

                <div className="map-zoom-controls">

                    <button
                        onClick={zoomIn}
                        disabled={zoom >= 3}
                        title="Przybliż"
                    >
                        +
                    </button>

                    <span className="map-zoom-value">
                        {Math.round(zoom * 100)}%
                    </span>

                    <button
                        onClick={zoomOut}
                        disabled={zoom <= 1}
                        title="Oddal"
                    >
                        −
                    </button>

                    <button
                        onClick={resetView}
                        title="Reset widoku"
                    >
                        ⌖
                    </button>

                </div>

            </div>

            {/* OBSZAR MAPY */}
            <div
                ref={viewportRef}
                className={`map-viewport ${
                    isDragging ? "is-dragging" : ""
                }`}
                onWheel={handleWheel}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
            >

                {/* Mapa i punkty poruszają się razem */}
                <div
                    className="map-content"
                    style={{
                        transform: `
                            translate3d(
                                ${position.x}px,
                                ${position.y}px,
                                0
                            )
                            scale(${zoom})
                        `
                    }}
                >

                    <img
                        src={`${process.env.PUBLIC_URL}/map.png`}
                        className="map-image"
                        alt="Mapa GTA"
                        draggable="false"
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
                                    top: `${point.y / 2048 * 100}%`,
                                    width: `${size}px`,
                                    height: `${size}px`
                                }}
                                onClick={() => setSelectedPoint(point)}
                                title={point.name}
                            />
                        );
                    })}

                </div>

            </div>

            {/* MODAL */}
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
