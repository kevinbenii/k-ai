import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import axios from "axios";
import ToolList from "./ToolList";

jest.mock("axios", () => ({ get: jest.fn(), post: jest.fn(), put: jest.fn(), delete: jest.fn() }));

const tool = (id, category) => ({ _id: id, name: "Tool " + id, category, description: "A helpful tool.", price: "Free", platform: "Web", img_name: "images/x.png", link: "/study" });

const renderList = (props) => render(<MemoryRouter><ToolList {...props} /></MemoryRouter>);

afterEach(() => jest.resetAllMocks());

test("shows tools from the server", async () => {
    axios.get.mockResolvedValue({ data: [tool("1", "Education and Research"), tool("2", "Coding and Technology")] });
    renderList();
    expect(await screen.findByText("Tool 1")).toBeInTheDocument();
    expect(screen.getByText("Tool 2")).toBeInTheDocument();
});

test("filters by category and limit", async () => {
    axios.get.mockResolvedValue({ data: [tool("1", "Coding and Technology"), tool("2", "Coding and Technology"), tool("3", "Education and Research")] });
    renderList({ category: "Coding and Technology", limit: 1 });
    expect(await screen.findByText("Tool 1")).toBeInTheDocument();
    expect(screen.queryByText("Tool 2")).not.toBeInTheDocument();
    expect(screen.queryByText("Tool 3")).not.toBeInTheDocument();
});

test("shows a friendly message when the server is down", async () => {
    axios.get.mockRejectedValue(new Error("network"));
    renderList();
    expect(await screen.findByText(/could not be loaded/i)).toBeInTheDocument();
});

test("skips malformed data from the server", async () => {
    axios.get.mockResolvedValue({ data: [null, { name: "No id" }, tool("1", "Writing and Creativity")] });
    renderList();
    expect(await screen.findByText("Tool 1")).toBeInTheDocument();
    expect(screen.queryByText("No id")).not.toBeInTheDocument();
});

test("searchable list filters as you type and can be cleared", async () => {
    axios.get.mockResolvedValue({ data: [tool("1", "Coding and Technology"), tool("2", "Education and Research")] });
    renderList({ searchable: true });
    expect(await screen.findByText("Tool 1")).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText(/search tools/i), { target: { value: "tool 2" } });
    expect(screen.queryByText("Tool 1")).not.toBeInTheDocument();
    expect(screen.getByText("Tool 2")).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText(/search tools/i), { target: { value: "zzz" } });
    expect(screen.getByText(/no tools match/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /clear search/i }));
    expect(screen.getByText("Tool 1")).toBeInTheDocument();
});

test("category picker narrows the list", async () => {
    axios.get.mockResolvedValue({ data: [tool("1", "Coding and Technology"), tool("2", "Education and Research")] });
    renderList({ searchable: true });
    await screen.findByText("Tool 1");
    fireEvent.change(screen.getByLabelText(/category/i), { target: { value: "Education and Research" } });
    expect(screen.queryByText("Tool 1")).not.toBeInTheDocument();
    expect(screen.getByText("Tool 2")).toBeInTheDocument();
});
