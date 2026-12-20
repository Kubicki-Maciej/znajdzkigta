
import React, { useState } from "react";
import points from "../data/points.json";
import locations from "../data/locations.json";

import LocationDetails from "./LocationDetails";
import "./Locations.css";

export default function Locations({ visited, toggleVisited }) {
    const [selectedLocation, setSelectedLocation] = useState(null);
    const [search, setSearch] = useState("");

    const getLocationPoints = (location) => {
        return points.filter(point =>
            point.location === location
        );
    };

    const filteredLocations = locations.filter(location =>
        location.toLowerCase().includes(search.toLowerCase())
    );

    const getProgress = (location) => {
        const locationPoints = getLocationPoints(location);

        const completed = locationPoints.filter(point =>
            visited.includes(point.name)
        ).length;

        return {
            completed,
            total: locationPoints.length,
            percentage: locationPoints.length > 0
                ? Math.round(completed / locationPoints.length * 100)
                : 0
        };
    };

    if (selectedLocation) {
        return (
            <LocationDetails
                location={selectedLocation}
                points={getLocationPoints(selectedLocation)}
                visited={visited}
                toggleVisited={toggleVisited}
                onBack={() => setSelectedLocation(null)}
            />
        );
    }

    const totalPoints = points.length;

    const totalVisited = points.filter(point =>
        visited.includes(point.name)
    ).length;

    return (
        <div className="locations-container">

            <div className="locations-header">
                <div>
                    <h1>Lokalizacje</h1>
                    <p>Przeglądaj i zapisuj odwiedzone miejsca.</p>
                </div>

                <div className="locations-total">
                    <strong>{totalVisited}/{totalPoints}</strong>
                    <span>Odwiedzone miejsca</span>
                </div>
            </div>

            <input
                type="text"
                className="location-search"
                placeholder="Szukaj lokalizacji..."
                value={search}
                onChange={e => setSearch(e.target.value)}
            />

            <div className="locations-grid">

                {filteredLocations.map(location => {
                    const progress = getProgress(location);
                    
                    return (
                        <button
                            key={location}
                            className="location-card"
                            onClick={() => setSelectedLocation(location)}
                        >
                            <div className="location-card-top">
                                <h3>{location}</h3>

                                <span className="location-arrow">
                                    →
                                </span>
                            </div>

                            <div className="location-card-info">
                                <span>
                                    {progress.completed}/{progress.total} miejsc
                                </span>

                                <span>
                                    {progress.percentage}%
                                </span>
                            </div>

                            <div className="progress-background">
                                <div
                                    className="progress-fill"
                                    style={{
                                        width: `${progress.percentage}%`
                                    }}
                                />
                            </div>

                        </button>
                    );
                })}

                {filteredLocations.length === 0 && (
                    <p>Nie znaleziono lokalizacji.</p>
                )}

            </div>

        </div>
    );
}
