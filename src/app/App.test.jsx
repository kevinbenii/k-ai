import { render, screen, fireEvent, within } from "@testing-library/react";
import App from "@/app/App";

beforeEach(() => {
    window.sessionStorage.clear();
    window.location.hash = "#/";
});

test("home page has the ask box, field guides and portfolio chrome", () => {
    render(<App />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/with receipts/);
    expect(screen.getAllByRole("search").length).toBeGreaterThan(1);   // header pill + hero ask box
    expect(screen.getByRole("heading", { name: /assistant that answers/ })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /Frequently asked/ })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Field guides" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /Answers you can check/ })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /Benchmarked/ })).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: /Talk to Nyansa/ })[0]).toHaveAttribute("href", "#/assistant");
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
});

test("the ask page is a focused command page", () => {
    window.location.hash = "#/ask";
    render(<App />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/AI tool for/);
    expect(screen.getAllByRole("search").length).toBeGreaterThan(0);
});

test("the lens demo re-ranks the same question live", () => {
    render(<App />);
    const tabs = screen.getByRole("tablist", { name: "Lens" });
    const list = () => screen.getByText(/Build a chatbot for my website/).nextElementSibling.textContent;
    fireEvent.click(within(tabs).getByRole("tab", { name: "Builder" }));
    const builder = list();
    fireEvent.click(within(tabs).getByRole("tab", { name: "Strategist" }));
    expect(within(tabs).getByRole("tab", { name: "Strategist" })).toHaveAttribute("aria-selected", "true");
    expect(list()).not.toBe(builder);
});

test("a field guide asks its question", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: /Which tools can translate or transcribe Twi/ }));
    expect(window.location.hash).toMatch(/^#\/brief\?q=Which/);
});

test("asking a question shows a cited brief, and a follow-up narrows it", () => {
    render(<App />);
    fireEvent.change(screen.getByLabelText("Ask K·AI"), { target: { value: "design images for marketing" } });
    fireEvent.click(screen.getByRole("button", { name: /Get the brief/ }));

    const brief = screen.getAllByRole("article")[0];
    expect(within(brief).getByRole("heading", { level: 2 })).toHaveTextContent("design images for marketing");
    expect(within(brief).getByText("Bottom line")).toBeInTheDocument();
    expect(within(brief).getAllByRole("button", { name: /^Source \d+$/ }).length).toBeGreaterThan(2);
    expect(within(brief).getByRole("complementary", { name: "Sources" })).toBeInTheDocument();
    expect(window.sessionStorage.getItem("kai-thread")).toMatch(/design images/);

    fireEvent.click(within(brief).getByRole("button", { name: /Which of these are free/ }));
    expect(screen.getAllByRole("article")).toHaveLength(2);
    expect(screen.getByText(/looked within your previous/)).toBeInTheDocument();
});

test("official links open safely in a new tab", () => {
    window.location.hash = "#/brief?q=Compare%20Otter%20vs%20Whisper&lens=student";
    render(<App />);
    const links = screen.getAllByRole("link", { name: /Official site/ });
    expect(links.length).toBe(2);
    for (const link of links) {
        expect(link).toHaveAttribute("rel", "noopener noreferrer");
        expect(link.getAttribute("href")).toMatch(/^https:\/\//);
    }
});

test("Claude mode panel only accepts Anthropic-shaped keys and keeps them in session storage", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: /Local mode/ }));
    fireEvent.change(screen.getByLabelText("Anthropic API key"), { target: { value: "not-a-key" } });
    fireEvent.click(screen.getByRole("button", { name: "Save key" }));
    expect(screen.getByRole("alert")).toHaveTextContent(/sk-ant-/);

    const key = "sk-ant-" + "b".repeat(40);
    fireEvent.change(screen.getByLabelText("Anthropic API key"), { target: { value: key } });
    fireEvent.click(screen.getByRole("button", { name: "Save key" }));
    expect(window.sessionStorage.getItem("kai-anthropic-key")).toBe(key);
    expect(window.localStorage.getItem("kai-anthropic-key")).toBeNull();
    expect(screen.getByRole("button", { name: /Claude mode on/ })).toBeInTheDocument();
});

test("catalog filters and the method page benchmark render", () => {
    window.location.hash = "#/catalog";
    const { unmount } = render(<App />);
    fireEvent.change(screen.getByLabelText("Cost"), { target: { value: "open" } });
    expect(screen.getByRole("status")).toHaveTextContent(/tools?$/);
    expect(screen.getAllByText("Open source").length).toBeGreaterThan(1);
    unmount();

    window.location.hash = "#/method";
    render(<App />);
    expect(screen.getByRole("heading", { name: "Benchmark" })).toBeInTheDocument();
    expect(screen.getByText("Core set: top-3")).toBeInTheDocument();
});

test("unknown pages and tools show a friendly not-found page", () => {
    window.location.hash = "#/tool/not-a-tool";
    render(<App />);
    expect(screen.getByRole("heading", { name: "Page not found" })).toBeInTheDocument();
});

test("the header search goes straight to a brief", () => {
    render(<App />);
    fireEvent.change(screen.getByLabelText("Search AI tools"), { target: { value: "make slides" } });
    fireEvent.submit(screen.getByRole("search", { name: "Quick search" }));
    expect(window.location.hash).toMatch(/^#\/brief\?q=make\+slides/);
});

test("Nyansa greets, answers with sources and remembers the thread", () => {
    window.location.hash = "#/assistant";
    render(<App />);
    expect(screen.getByRole("heading", { level: 1, name: "Nyansa" })).toBeInTheDocument();
    expect(screen.getByText(/I'm Nyansa, K·AI's assistant/)).toBeInTheDocument();

    const input = screen.getByLabelText("Message Nyansa");
    fireEvent.change(input, { target: { value: "design images for marketing" } });
    fireEvent.click(screen.getByRole("button", { name: "Send" }));
    expect(screen.getAllByRole("link", { name: /^Source 1: / }).length).toBeGreaterThan(0);
    expect(screen.getByRole("list", { name: "Shortlist" })).toBeInTheDocument();
    expect(window.sessionStorage.getItem("kai-nyansa")).toMatch(/design images/);

    fireEvent.change(input, { target: { value: "which of these are free?" } });
    fireEvent.click(screen.getByRole("button", { name: "Send" }));
    expect(screen.getAllByRole("list", { name: "Shortlist" })).toHaveLength(2);

    fireEvent.change(input, { target: { value: "start over" } });
    fireEvent.click(screen.getByRole("button", { name: "Send" }));
    expect(screen.getByText(/Fresh start/)).toBeInTheDocument();
    expect(screen.queryAllByRole("list", { name: "Shortlist" })).toHaveLength(0);
});

test("New chat forgets the thread in one click", () => {
    window.location.hash = "#/assistant";
    render(<App />);
    expect(screen.queryByRole("button", { name: "New chat" })).toBeNull();
    fireEvent.change(screen.getByLabelText("Message Nyansa"), { target: { value: "transcribe lectures" } });
    fireEvent.click(screen.getByRole("button", { name: "Send" }));
    expect(screen.getByRole("list", { name: "Shortlist" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "New chat" }));
    expect(screen.queryAllByRole("list", { name: "Shortlist" })).toHaveLength(0);
    expect(window.sessionStorage.getItem("kai-nyansa")).not.toMatch(/transcribe/);
    expect(screen.queryByRole("button", { name: "New chat" })).toBeNull();
    expect(screen.getByLabelText("Message Nyansa")).toHaveFocus();
});

test("voice controls only appear where the browser supports them", () => {
    window.location.hash = "#/assistant";
    render(<App />);
    expect(screen.queryByRole("button", { name: "Speak your question" })).toBeNull();   // jsdom has no speech recognition
});

test("copy link shares the latest question as a brief link", async () => {
    const writeText = vi.fn(() => Promise.resolve());
    Object.defineProperty(navigator, "clipboard", { value: { writeText }, configurable: true });
    window.location.hash = "#/brief?q=transcribe%20lectures&lens=student";
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: /Copy link/ }));
    expect(writeText).toHaveBeenCalledTimes(1);
    const url = new URL(writeText.mock.calls[0][0]);
    expect(url.hash).toBe("#/brief?q=transcribe+lectures&lens=student");
    expect(await screen.findByText("Link copied")).toBeInTheDocument();
});
