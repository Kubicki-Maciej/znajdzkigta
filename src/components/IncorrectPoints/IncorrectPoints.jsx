
import React, { useEffect } from "react";

export default function IncorrectPoints() {

    const logIncorrectPoints = () => {
        const incorrectPoints = JSON.parse(
            localStorage.getItem("incorrectPoints") || "[]"
        );

        console.clear();

        console.group("⚠ BŁĘDNE POZYCJE");

        if (incorrectPoints.length === 0) {
            console.log("Brak błędnych pozycji.");
        } else {
            incorrectPoints.forEach((point, index) => {
                console.log(`${index + 1}. ${point}`);
            });
        }

        console.groupEnd();
        console.log(localStorage.getItem("incorrectPoints") || [])
        console.log("Łącznie:", incorrectPoints.length);
    };

    useEffect(() => {
        logIncorrectPoints();
    }, []);

    return (
        
            <button onClick={logIncorrectPoints}>
                Wyświetl błędne pozycje w konsoli
            </button>
       
    );
}
