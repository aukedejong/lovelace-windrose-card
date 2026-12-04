import { describe, expect, jest, test } from "@jest/globals";
import type { Svg } from "@svgdotjs/svg.js";
import type { CardConfigWrapper } from "../config/CardConfigWrapper";
import type { DimensionCalculator } from "../dimensions/DimensionCalculator";
import { CurrentDirectionRenderer } from "./CurrentDirectionRenderer";

function makeRenderer(disableAnimations: boolean) {
    const center = { x: 100, y: 80 };
    const dimensionCalculator = {
        roseCenter: () => center,
        roseRadius: 60,
    } as DimensionCalculator;
    const config = {
        disableAnimations,
        currentDirection: { arrowDirection: "in", arrowLocation: "to", arrowSize: 10, centerCircleSize: 4 },
        roseConfig: { centerCircleConfig: { enabled: false } },
        cardColor: { roseCurrentDirectionArrow: "blue" },
    } as CardConfigWrapper;

    const animation = { transform: jest.fn().mockReturnThis(), ease: jest.fn() };
    const arrow = { attr: jest.fn(), transform: jest.fn(), animate: jest.fn(() => animation) };
    const calm = { attr: jest.fn(), center: jest.fn().mockReturnThis() };
    const svg = { path: () => arrow, circle: () => calm } as unknown as Svg;
    return { renderer: new CurrentDirectionRenderer(config, dimensionCalculator, svg), arrow, calm, animation };
}

describe("current direction arrow", () => {
    test("updates immediately when animations are disabled, including after calm winds", () => {
        const { renderer, arrow, calm } = makeRenderer(true);

        renderer.drawCurrentWindDirection(90);
        expect(arrow.transform).toHaveBeenLastCalledWith({ rotate: 270, originX: 100, originY: 80 });
        renderer.drawCurrentWindDirection(undefined);
        expect(arrow.attr).toHaveBeenLastCalledWith({ visibility: "hidden" });
        expect(calm.attr).toHaveBeenLastCalledWith({ visibility: "visible" });

        renderer.drawCurrentWindDirection(270);
        expect(arrow.transform).toHaveBeenLastCalledWith({ rotate: 90, originX: 100, originY: 80 });
        expect(arrow.attr).toHaveBeenLastCalledWith({ visibility: "visible" });
        expect(calm.attr).toHaveBeenLastCalledWith({ visibility: "hidden" });
        expect(arrow.animate).not.toHaveBeenCalled();
    });

    test("keeps the existing transition when animations are enabled", () => {
        const { renderer, arrow, animation } = makeRenderer(false);

        renderer.drawCurrentWindDirection(90);
        expect(arrow.animate).toHaveBeenCalledWith(700, 0, "now");
        expect(animation.transform).toHaveBeenCalledWith({ rotate: 270, originX: 100, originY: 80 });
        expect(animation.ease).toHaveBeenCalledWith("<>");
        expect(arrow.transform).not.toHaveBeenCalled();
    });
});
