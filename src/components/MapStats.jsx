import points from "../data/points.json";
import { useEffect, useState } from "react";

export default function MapStats({}){

        const [incorrectPoints, setIncorrectPoints] = useState(() => {
            return JSON.parse(
                localStorage.getItem("incorrectPoints") || "[]"
            );
        });
            // Wczytywanie odwiedzonych punktów
            const [visited, setVisited] = useState(() => {
                try {
                    const saved = localStorage.getItem("visitedPoints");
                    return saved ? JSON.parse(saved) : [];
                } catch {
                    return [];
                }
            });
    
        useEffect(() => {
            localStorage.setItem(
                "incorrectPoints",
                JSON.stringify(incorrectPoints)
            );
        }, [incorrectPoints]);
    return(
        <div className="map-stats">
                <span>
                    Odwiedzone: {
                        points.filter(p =>
                            visited.includes(p.name)
                        ).length
                    } / {points.length}
                </span>
                <br/>
                <span>
                    Błędne pozycje: {incorrectPoints.length}
                </span>
            </div>
    )
}