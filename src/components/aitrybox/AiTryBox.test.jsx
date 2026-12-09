import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import AiTryBox from "./AiTryBox";
import { generate } from "../../lib/ai";

jest.mock("../../lib/ai", () => ({ ...jest.requireActual("../../lib/ai"), generate: jest.fn() }));

const fakeKey = "sk-ant-" + "b".repeat(40);

afterEach(() => {
    window.sessionStorage.clear();
    window.localStorage.clear();
    jest.resetAllMocks();
});

test("shows a labelled sample without a key", async () => {
    render(<AiTryBox tool="study" />);
    await userEvent.click(screen.getByRole("button", { name: "See a sample" }));
    expect(screen.getByText("SAMPLE RESULT")).toBeInTheDocument();
    expect(screen.getByText("Study guide: Photosynthesis")).toBeInTheDocument();
    expect(generate).not.toHaveBeenCalled();
});

test("asks for a key before generating", async () => {
    render(<AiTryBox tool="task" />);
    await userEvent.type(screen.getByLabelText(/Your text/), "plan my week");
    await userEvent.click(screen.getByRole("button", { name: "Generate" }));
    expect(screen.getByRole("alert")).toHaveTextContent(/Add your Anthropic API key/);
    expect(screen.getByLabelText("Anthropic API key")).toBeInTheDocument();
    expect(generate).not.toHaveBeenCalled();
});

test("rejects a malformed key and keeps a good one for the tab only", async () => {
    render(<AiTryBox tool="write" />);
    await userEvent.click(screen.getByRole("button", { name: "Add key" }));
    await userEvent.type(screen.getByLabelText("Anthropic API key"), "not-a-key");
    await userEvent.click(screen.getByRole("button", { name: "Save key" }));
    expect(screen.getByRole("alert")).toHaveTextContent(/doesn't look like/);

    await userEvent.clear(screen.getByLabelText("Anthropic API key"));
    await userEvent.type(screen.getByLabelText("Anthropic API key"), fakeKey);
    await userEvent.click(screen.getByRole("button", { name: "Save key" }));
    expect(screen.getByText(/for this tab only/)).toBeInTheDocument();
    expect(window.sessionStorage.getItem("kai-anthropic-key")).toBe(fakeKey);
    expect(window.localStorage.getItem("kai-anthropic-key")).toBeNull();
});

test("shows the AI's answer as plain text", async () => {
    window.sessionStorage.setItem("kai-anthropic-key", fakeKey);
    generate.mockResolvedValue({ result: { title: "<b>Title</b>", sections: [{ heading: "Fixed code", format: "code", items: ["<img src=x onerror=alert(1)>"] }] } });
    render(<AiTryBox tool="codefixer" />);
    await userEvent.type(screen.getByLabelText(/Your text/), "print(1/0)");
    await userEvent.click(screen.getByRole("button", { name: "Generate" }));
    expect(await screen.findByText("<b>Title</b>")).toBeInTheDocument();
    expect(screen.getByText("<img src=x onerror=alert(1)>")).toBeInTheDocument();
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
    expect(generate.mock.calls[0][0].apiKey).toBe(fakeKey);
});

test("shows a friendly error", async () => {
    window.sessionStorage.setItem("kai-anthropic-key", fakeKey);
    generate.mockResolvedValue({ error: "That API key was not accepted. Check it and try again." });
    render(<AiTryBox tool="study" />);
    await userEvent.type(screen.getByLabelText(/Your text/), "notes");
    await userEvent.click(screen.getByRole("button", { name: "Generate" }));
    expect(await screen.findByRole("alert")).toHaveTextContent(/not accepted/);
});
