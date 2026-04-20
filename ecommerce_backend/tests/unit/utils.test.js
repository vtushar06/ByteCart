// ─── Unit Tests: ErrorHandler utility class ───────────────────────────────
import ErrorHandler from "../../src/utils/utility-class.js";
describe("ErrorHandler", () => {
    it("should create an error with a message and status code", () => {
        const err = new ErrorHandler("Product not found", 404);
        expect(err.message).toBe("Product not found");
        expect(err.statusCode).toBe(404);
    });
    it("should be an instance of Error", () => {
        const err = new ErrorHandler("Unauthorized", 401);
        expect(err).toBeInstanceOf(Error);
    });
    it("should default statusCode correctly when provided", () => {
        const err = new ErrorHandler("Bad request", 400);
        expect(err.statusCode).toBe(400);
    });
});
// ─── Unit Tests: calculatePercentage utility ──────────────────────────────
import { calculatePercentage } from "../../src/utils/features.js";
describe("calculatePercentage", () => {
    it("returns thisMonth * 100 when lastMonth is 0", () => {
        expect(calculatePercentage(5, 0)).toBe(500);
    });
    it("calculates correct percentage growth", () => {
        expect(calculatePercentage(10, 5)).toBe(200);
    });
    it("returns a rounded number", () => {
        const result = calculatePercentage(1, 3);
        expect(Number.isInteger(result)).toBe(true);
    });
    it("handles equal values", () => {
        expect(calculatePercentage(10, 10)).toBe(100);
    });
});
// ─── Unit Tests: getChartData utility ────────────────────────────────────
import { getChartData } from "../../src/utils/features.js";
describe("getChartData", () => {
    it("fills array with zeros for empty docArr", () => {
        const result = getChartData({
            length: 6,
            docArr: [],
            today: new Date(),
        });
        expect(result).toEqual([0, 0, 0, 0, 0, 0]);
    });
    it("returns an array of the correct length", () => {
        const result = getChartData({
            length: 12,
            docArr: [],
            today: new Date(),
        });
        expect(result).toHaveLength(12);
    });
    it("counts documents within the chart window", () => {
        const today = new Date();
        const doc = {
            createdAt: new Date(today.getFullYear(), today.getMonth(), 1),
        };
        const result = getChartData({
            length: 6,
            docArr: [doc],
            today,
        });
        // Current month document should appear in last index
        expect(result[5]).toBe(1);
    });
});
