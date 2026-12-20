
import React from "react";
import "./LocationDetails.css";

export default function LocationDetails({
    location,
    points,
    visited,
    toggleVisited,
    onBack
}) {
    const completed = points.filter(point =>
        visited.includes(point.name)
    ).length;

    const percentage = points.length > 0
        ? Math.round(completed / points.length * 100)
        : 0;

    return (
        <div className="location-details">

            <button
                className="back-button"
                onClick={onBack}
            >
                ← Powrót do lokalizacji
            </button>

            <div className="details-header">

                <div>
                    <h1>{location}</h1>
                    <p>Lista miejsc w tej lokalizacji</p>
                </div>

                <div className="details-progress">
                    <strong>{completed}/{points.length}</strong>
                    <span>{percentage}% ukończono</span>
                </div>

            </div>

            <div className="details-progress-background">
                <div
                    className="details-progress-fill"
                    style={{ width: `${percentage}%` }}
                />
            </div>

            {points.length === 0 ? (
                <div className="empty-location">
                    <h3>Brak punktów</h3>
                    <p>
                        Nie znaleziono żadnych miejsc w tej lokalizacji.
                    </p>
                </div>
            ) : (

                <div className="places-grid">

                    {points.map((point, index) => {
                        const isVisited = visited.includes(point.name);

                        return (
                            <div
                                key={`${point.name}-${index}`}
                                className={`place-card ${
                                    isVisited ? "place-visited" : ""
                                }`}
                            >
{/* 
                                <img
    src={`${process.env.PUBLIC_URL}/images/${point.name}`}
    alt={point.name}
    className="place-image"
    loading="lazy"
    onError={(e) => {
        console.error("Nie znaleziono zdjęcia:", point.name);
        e.currentTarget.style.display = "none";
    }}
/> */}
<img
                            src={`${process.env.PUBLIC_URL}/images/${point.name}`}
                            alt={point.name}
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

                                <div className="place-info">

                                    <span className="place-name">
                                        {point.name}
                                    </span>

                                    <label className="place-checkbox">

                                        <input
                                            type="checkbox"
                                            checked={isVisited}
                                            onChange={() =>
                                                toggleVisited(point.name)
                                            }
                                        />

                                        <span>
                                            {isVisited
                                                ? "Odwiedzone"
                                                : "Nieodwiedzone"}
                                        </span>

                                    </label>

                                </div>

                                <div className="place-metadata">
                                    <span>X: {point.x.toFixed(1)}</span>
                                    <span>Y: {point.y.toFixed(1)}</span>
                                </div>

                            </div>
                        );
                    })}

                </div>
            )}

        </div>
    );
}
