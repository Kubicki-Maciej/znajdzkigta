
import { useState, useRef, useCallback } from "react";

const MIN_ZOOM = 1;
const MAX_ZOOM = 4;

export function useMapNavigation() {
    const viewportRef = useRef(null);

    const [zoom, setZoom] = useState(1);
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [isDragging, setIsDragging] = useState(false);

    const zoomRef = useRef(1);
    const positionRef = useRef({ x: 0, y: 0 });
    const dragRef = useRef(null);

    // Ograniczenie przesuwania
    const clampPosition = useCallback((x, y, scale) => {
        const viewport = viewportRef.current;

        if (!viewport) return { x: 0, y: 0 };

        const rect = viewport.getBoundingClientRect();

        const maxX = (rect.width * (scale - 1)) / 2;
        const maxY = (rect.height * (scale - 1)) / 2;

        return {
            x: Math.max(-maxX, Math.min(maxX, x)),
            y: Math.max(-maxY, Math.min(maxY, y))
        };
    }, []);

    // Zoom względem kursora
    const zoomAt = useCallback((newZoom, clientX, clientY) => {
        const viewport = viewportRef.current;

        if (!viewport) return;

        const oldZoom = zoomRef.current;

        const nextZoom = Math.max(
            MIN_ZOOM,
            Math.min(MAX_ZOOM, newZoom)
        );

        if (nextZoom === oldZoom) return;

        const rect = viewport.getBoundingClientRect();

        const mouseX = clientX - rect.left - rect.width / 2;
        const mouseY = clientY - rect.top - rect.height / 2;

        const current = positionRef.current;

        const ratio = nextZoom / oldZoom;

        const nextX = mouseX - (mouseX - current.x) * ratio;
        const nextY = mouseY - (mouseY - current.y) * ratio;

        const nextPosition = clampPosition(
            nextX,
            nextY,
            nextZoom
        );

        zoomRef.current = nextZoom;
        positionRef.current = nextPosition;

        setZoom(nextZoom);
        setPosition(nextPosition);
    }, [clampPosition]);

    // Kółko myszy
    const handleWheel = useCallback((e) => {
        e.preventDefault();

        const factor = Math.exp(-e.deltaY * 0.002);

        zoomAt(
            zoomRef.current * factor,
            e.clientX,
            e.clientY
        );
    }, [zoomAt]);

    // Przybliżanie
    const zoomIn = useCallback(() => {
        const viewport = viewportRef.current;
        if (!viewport) return;

        const rect = viewport.getBoundingClientRect();

        zoomAt(
            zoomRef.current + 0.25,
            rect.left + rect.width / 2,
            rect.top + rect.height / 2
        );
    }, [zoomAt]);

    // Oddalanie
    const zoomOut = useCallback(() => {
        const viewport = viewportRef.current;
        if (!viewport) return;

        const rect = viewport.getBoundingClientRect();

        zoomAt(
            zoomRef.current - 0.25,
            rect.left + rect.width / 2,
            rect.top + rect.height / 2
        );
    }, [zoomAt]);

    // Rozpoczęcie przeciągania
    const handlePointerDown = useCallback((e) => {
        if (e.button !== 0) return;

        // Nie przechwytuj kliknięcia punktu
        if (e.target.closest(".map-point")) return;

        e.currentTarget.setPointerCapture(e.pointerId);

        dragRef.current = {
            pointerId: e.pointerId,
            startX: e.clientX,
            startY: e.clientY,
            initialX: positionRef.current.x,
            initialY: positionRef.current.y
        };

        setIsDragging(true);
    }, []);

    // Przesuwanie
    const handlePointerMove = useCallback((e) => {
        const drag = dragRef.current;

        if (!drag || drag.pointerId !== e.pointerId) return;

        const deltaX = e.clientX - drag.startX;
        const deltaY = e.clientY - drag.startY;

        const next = clampPosition(
            drag.initialX + deltaX,
            drag.initialY + deltaY,
            zoomRef.current
        );

        positionRef.current = next;
        setPosition(next);
    }, [clampPosition]);

    // Zakończenie przeciągania
    const handlePointerUp = useCallback((e) => {
        if (dragRef.current?.pointerId !== e.pointerId) return;

        dragRef.current = null;
        setIsDragging(false);
    }, []);

    // Reset
    const resetView = useCallback(() => {
        dragRef.current = null;

        zoomRef.current = 1;
        positionRef.current = { x: 0, y: 0 };

        setZoom(1);
        setPosition({ x: 0, y: 0 });
        setIsDragging(false);
    }, []);

    return {
        viewportRef,
        zoom,
        position,
        isDragging,

        handleWheel,
        handlePointerDown,
        handlePointerMove,
        handlePointerUp,

        zoomIn,
        zoomOut,
        resetView
    };
}
