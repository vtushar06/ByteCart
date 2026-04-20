import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Loader, { Skeleton } from "../components/Loader";


describe("Loader Component", () => {
  it("renders without crashing", () => {
    const { container } = render(<Loader />);
    expect(container).toBeTruthy();
  });

  it("has the loader section element", () => {
    const { container } = render(<Loader />);
    const section = container.querySelector(".loader");
    expect(section).not.toBeNull();
  });
});


describe("Skeleton Component", () => {
  it("renders default 3 skeleton items", () => {
    const { container } = render(<Skeleton />);
    const items = container.querySelectorAll(".skeleton-shape");
    expect(items).toHaveLength(3);
  });

  it("renders correct number of skeleton items when length prop is passed", () => {
    const { container } = render(<Skeleton length={5} />);
    const items = container.querySelectorAll(".skeleton-shape");
    expect(items).toHaveLength(5);
  });

  it("applies custom width style", () => {
    const { container } = render(<Skeleton width="50vw" />);
    const wrapper = container.querySelector(".skeleton-loader") as HTMLElement;
    expect(wrapper.style.width).toBe("50vw");
  });

  it("applies default width of 'unset' when no width prop passed", () => {
    const { container } = render(<Skeleton />);
    const wrapper = container.querySelector(".skeleton-loader") as HTMLElement;
    expect(wrapper.style.width).toBe("unset");
  });
});
