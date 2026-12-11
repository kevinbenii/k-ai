// Test setup: jest-dom matchers and browser APIs that jsdom lacks
import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

afterEach(() => cleanup());

if (typeof window !== "undefined") {
    if (!window.matchMedia) {
        window.matchMedia = () => ({ matches: false, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {} });
    }
    window.scrollTo = () => {};
    window.HTMLCanvasElement.prototype.getContext = () => null;   // canvas art is skipped in tests
    window.HTMLElement.prototype.scrollIntoView = function scrollIntoView() {};
    if (!globalThis.IntersectionObserver) {
        globalThis.IntersectionObserver = class { observe() {} unobserve() {} disconnect() {} };
    }
}
