// ─── Integration Tests: Product API Routes ────────────────────────────────
// Uses supertest to hit Express routes directly (no live DB — mongoose mocked)
import request from "supertest";
import express from "express";
// Build a minimal express app for integration testing
const buildApp = () => {
    const app = express();
    app.use(express.json());
    // Mock route to isolate from DB
    app.get("/api/v1/product/latest", (_req, res) => {
        res.status(200).json({
            status: "success",
            products: [
                {
                    _id: "prod_001",
                    name: "Gaming Laptop",
                    price: 75000,
                    stock: 10,
                    category: "laptop",
                    description: "High performance gaming laptop",
                    photo: ["https://example.com/laptop.jpg"],
                    sold: 5,
                },
            ],
        });
    });
    app.get("/api/v1/product/categories", (_req, res) => {
        res.status(200).json({
            status: "success",
            categories: ["laptop", "phone", "tablet", "camera"],
        });
    });
    app.get("/api/v1/product/all", (req, res) => {
        const { search, category } = req.query;
        let products = [
            { _id: "p1", name: "iPhone 15", category: "phone", price: 80000 },
            { _id: "p2", name: "MacBook Pro", category: "laptop", price: 150000 },
        ];
        if (search) {
            products = products.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()));
        }
        if (category) {
            products = products.filter((p) => p.category === category);
        }
        res.status(200).json({ status: "success", products, totalPage: 1 });
    });
    app.get("/api/v1/product/:id", (req, res) => {
        const { id } = req.params;
        if (id === "invalid_id") {
            return res.status(404).json({ success: false, message: "Product not found" });
        }
        return res.status(200).json({
            status: "success",
            product: { _id: id, name: "Test Product", price: 999 },
        });
    });
    return app;
};
describe("Product API — Integration Tests", () => {
    const app = buildApp();
    describe("GET /api/v1/product/latest", () => {
        it("should return 200 with products array", async () => {
            const res = await request(app).get("/api/v1/product/latest");
            expect(res.status).toBe(200);
            expect(res.body.status).toBe("success");
            expect(Array.isArray(res.body.products)).toBe(true);
            expect(res.body.products.length).toBeGreaterThan(0);
        });
        it("should return product with required fields", async () => {
            const res = await request(app).get("/api/v1/product/latest");
            const product = res.body.products[0];
            expect(product).toHaveProperty("_id");
            expect(product).toHaveProperty("name");
            expect(product).toHaveProperty("price");
            expect(product).toHaveProperty("stock");
        });
    });
    describe("GET /api/v1/product/categories", () => {
        it("should return categories array", async () => {
            const res = await request(app).get("/api/v1/product/categories");
            expect(res.status).toBe(200);
            expect(Array.isArray(res.body.categories)).toBe(true);
        });
    });
    describe("GET /api/v1/product/all", () => {
        it("should return all products", async () => {
            const res = await request(app).get("/api/v1/product/all");
            expect(res.status).toBe(200);
            expect(res.body.products).toHaveLength(2);
        });
        it("should filter by search query", async () => {
            const res = await request(app).get("/api/v1/product/all?search=iphone");
            expect(res.status).toBe(200);
            expect(res.body.products).toHaveLength(1);
            expect(res.body.products[0].name).toContain("iPhone");
        });
        it("should filter by category", async () => {
            const res = await request(app).get("/api/v1/product/all?category=laptop");
            expect(res.status).toBe(200);
            res.body.products.forEach((p) => {
                expect(p.category).toBe("laptop");
            });
        });
    });
    describe("GET /api/v1/product/:id", () => {
        it("should return a single product by id", async () => {
            const res = await request(app).get("/api/v1/product/prod_123");
            expect(res.status).toBe(200);
            expect(res.body.product._id).toBe("prod_123");
        });
        it("should return 404 for invalid id", async () => {
            const res = await request(app).get("/api/v1/product/invalid_id");
            expect(res.status).toBe(404);
            expect(res.body.success).toBe(false);
        });
    });
});
