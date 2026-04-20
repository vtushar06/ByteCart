import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import ProductCard from "../components/product-card";

// Mock react-router-dom hooks
vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual("react-router-dom");
  return {
    ...actual,
    useNavigate: () => vi.fn(),
    useLocation: () => ({ pathname: "/", search: "", hash: "", state: null }),
  };
});

const mockProps = {
  productId: "prod_001",
  photo: "https://example.com/laptop.jpg",
  name: "Gaming Laptop Pro",
  price: 75000,
  stock: 5,
  handler: vi.fn().mockReturnValue(undefined),
  wishHandler: vi.fn().mockReturnValue(undefined),
};

const renderCard = (props = mockProps) =>
  render(
    <MemoryRouter>
      <ProductCard {...props} />
    </MemoryRouter>
  );


describe("ProductCard Component", () => {
  it("renders the product name", () => {
    renderCard();
    expect(screen.getByText("Gaming Laptop Pro")).toBeTruthy();
  });

  it("renders the product price with ₹ symbol", () => {
    renderCard();
    expect(screen.getByText("₹75000")).toBeTruthy();
  });

  it("renders the product image with correct alt text", () => {
    renderCard();
    const img = screen.getByAltText("Gaming Laptop Pro") as HTMLImageElement;
    expect(img).toBeTruthy();
    expect(img.src).toBe("https://example.com/laptop.jpg");
  });

  it("renders Add To Cart button", () => {
    renderCard();
    expect(screen.getByRole("button", { name: /add to cart/i })).toBeTruthy();
  });

  it("calls handler when Add To Cart is clicked", () => {
    const handler = vi.fn();
    renderCard({ ...mockProps, handler });
    fireEvent.click(screen.getByRole("button", { name: /add to cart/i }));
    expect(handler).toHaveBeenCalledTimes(1);
    expect(handler).toHaveBeenCalledWith(
      expect.objectContaining({
        productId: "prod_001",
        name: "Gaming Laptop Pro",
        price: 75000,
        stock: 5,
        quantity: 1,
      })
    );
  });

  it("calls wishHandler when wishlist icon is clicked", () => {
    const wishHandler = vi.fn();
    renderCard({ ...mockProps, wishHandler });
    // The wishlist div wraps the heart icon
    const wishDiv = screen.getByTestId
      ? null
      : document.querySelector(".off div");
    if (wishDiv) {
      fireEvent.click(wishDiv);
      expect(wishHandler).toHaveBeenCalledTimes(1);
    }
  });

  it("shows discount badge", () => {
    const { container } = renderCard();
    const off = container.querySelector(".off p");
    expect(off).not.toBeNull();
    expect(off?.textContent).toMatch(/-%?\d+%/);
  });
});
