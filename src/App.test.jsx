import { render, screen, waitFor } from "@testing-library/react";
import axios from "axios";
import App from "./App";

jest.mock("axios", () => ({ get: jest.fn(), post: jest.fn(), put: jest.fn(), delete: jest.fn() }));

test("home page renders with navigation and footer", async () => {
    axios.get.mockResolvedValue({ data: [] });
    render(<App />);
    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
    expect(screen.getAllByText(/AI Directory/i).length).toBeGreaterThan(0);
    await waitFor(() => expect(screen.queryByText("Loading tools...")).not.toBeInTheDocument());
});
