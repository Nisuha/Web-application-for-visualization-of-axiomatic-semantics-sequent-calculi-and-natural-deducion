import { useSyncExternalStore } from "react";

export const ZOOMS = [0.5, 0.67, 0.8, 0.9, 1, 1.1, 1.25, 1.5, 1.75, 2];

let zoom = 1;
const listeners = new Set();

export function setZoom(value) {
    zoom = value;
    listeners.forEach((listener) => listener());
}

function subscribe(listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
}

export function useZoom() {
    return useSyncExternalStore(subscribe, () => zoom);
}

export function zoomStep(value, direction) {
    const index = ZOOMS.indexOf(value);
    return ZOOMS[Math.min(Math.max(index + direction, 0), ZOOMS.length - 1)];
}
