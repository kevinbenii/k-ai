// Field guides: starting questions drawn from the problems Kevin builds for.
// Each links to the portfolio project that tackles the same problem.
const guides = [
    {
        id: "storm", icon: "storm", title: "Hurricane readiness",
        question: "Which tools help map hurricane shelters and flood risk?",
        blurb: "GIS, satellite imagery and open data for coastal planning.",
        project: { name: "StormReady SC", url: "https://kevinbenii.github.io/stormready-sc/" }
    },
    {
        id: "care", icon: "care", title: "Home care operations",
        question: "What can schedule caregiver shifts and transcribe care notes?",
        blurb: "Scheduling, routing and note-taking for care teams.",
        project: { name: "CareMatch", url: "https://kevinbenii.github.io/carematch/" }
    },
    {
        id: "shop", icon: "shop", title: "Small online store",
        question: "Free tools to write Shopify product descriptions and marketing graphics",
        blurb: "Copy, visuals and automation on a small-business budget.",
        project: { name: "ShopLens", url: "https://kevinbenii.github.io/shoplens/" }
    },
    {
        id: "twi", icon: "twi", title: "Twi and English",
        question: "Which tools can translate or transcribe Twi?",
        blurb: "Translation and speech for a low-resource language.",
        project: { name: "Twi Bridge", url: "https://kevinbenii.github.io/twi-bridge/" }
    },
    {
        id: "sales", icon: "voice", title: "Sales practice",
        question: "Tools to transcribe sales calls and create realistic voices",
        blurb: "Speech-to-text and voice for call coaching.",
        project: { name: "PitchPerfect", url: "https://kevinbenii.github.io/pitchperfect/" }
    },
    {
        id: "study", icon: "study", title: "CIS coursework",
        question: "Best free AI tools for a student learning Python and SQL",
        blurb: "Notebooks, coding help and study tools that cost nothing.",
        project: { name: "Chore Planner", url: "https://kevinbenii.github.io/Chore-Chart/" }
    }
];

export const QUICK_ASKS = [
    "Compare Otter vs Whisper",
    "Alternatives to Grammarly",
    "Open-source tools that run offline",
    "AI tools for a consulting slide deck",
    "What is NotebookLM?"
];

export default guides;
