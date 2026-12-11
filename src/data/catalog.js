// K·AI catalog: the grounded source every answer is built from.
// Each card is short, factual and points to the tool's official site (the "receipt").
// Plans and features change often, so cards describe the pricing model, not prices,
// and every answer tells people to confirm on the official site.
//
// pricing: "free" | "freemium" (free tier + paid plans) | "paid" | "open" (open source / open weights)
// local:   can run on your own computer without sending data to the vendor
// api:     offers a developer API or library

export const CHECKED = "December 2026";

export const CATEGORIES = [
    "Assistants",
    "Research",
    "Coding",
    "Data & analytics",
    "Writing",
    "Design & media",
    "Speech & audio",
    "Languages",
    "Maps & GIS",
    "Operations",
    "Commerce",
    "Open models"
];

export const PRICING = {
    free: "Free",
    freemium: "Free tier + paid plans",
    paid: "Paid",
    open: "Open source"
};

const tools = [
    // ---------- Assistants ----------
    {
        id: "chatgpt", name: "ChatGPT", maker: "OpenAI", url: "https://chatgpt.com",
        category: "Assistants", pricing: "freemium", access: ["Web", "Desktop", "Mobile"], api: true, local: false,
        aliases: ["chatgpt", "chat gpt", "openai chatgpt"],
        summary: "General-purpose AI assistant for writing, analysis, coding help and questions about uploaded files and images.",
        goodFor: ["drafting and rewriting", "brainstorming", "analyzing uploaded files"],
        watchOut: "The free tier has usage limits. Check data settings before pasting anything confidential.",
        tags: "assistant chatbot general writing brainstorm explain study homework analysis files images voice gpt llm"
    },
    {
        id: "claude", name: "Claude", maker: "Anthropic", url: "https://claude.ai",
        category: "Assistants", pricing: "freemium", access: ["Web", "Desktop", "Mobile"], api: true, local: false,
        aliases: ["claude", "claude ai", "anthropic claude"],
        summary: "AI assistant that is strong at long documents, careful writing, analysis and coding help.",
        goodFor: ["long documents and reports", "careful writing and editing", "coding and data analysis"],
        watchOut: "The free tier has usage limits. Answers can still be wrong, so check facts that matter.",
        tags: "assistant chatbot general writing edit report long documents pdf analysis coding reasoning study llm"
    },
    {
        id: "gemini", name: "Gemini", maker: "Google", url: "https://gemini.google.com",
        category: "Assistants", pricing: "freemium", access: ["Web", "Mobile"], api: true, local: false,
        aliases: ["gemini", "google gemini", "bard"],
        summary: "Google's AI assistant, connected to Google apps such as Gmail, Docs and Drive.",
        goodFor: ["questions about your Google Docs and Gmail", "quick research", "image understanding"],
        watchOut: "Google app connections depend on your account type. School and work accounts may have it turned off.",
        tags: "assistant chatbot general google workspace gmail docs drive search writing study llm"
    },
    {
        id: "ms-copilot", name: "Microsoft Copilot", maker: "Microsoft", url: "https://copilot.microsoft.com",
        category: "Assistants", pricing: "freemium", access: ["Web", "Windows", "Mobile"], api: false, local: false,
        aliases: ["microsoft copilot", "copilot", "bing chat", "m365 copilot", "microsoft 365 copilot"],
        summary: "Microsoft's AI assistant in Windows and Edge; paid Microsoft 365 plans add it to Word, Excel, PowerPoint and Outlook.",
        goodFor: ["help inside Word, Excel and PowerPoint", "email summaries in Outlook", "quick web answers"],
        watchOut: "Copilot inside the Office apps needs a qualifying Microsoft 365 plan.",
        tags: "assistant chatbot general microsoft office word excel powerpoint outlook teams enterprise business slides email"
    },
    {
        id: "perplexity", name: "Perplexity", maker: "Perplexity AI", url: "https://www.perplexity.ai",
        category: "Assistants", pricing: "freemium", access: ["Web", "Mobile"], api: true, local: false,
        aliases: ["perplexity", "perplexity ai"],
        summary: "AI search engine that answers questions with links to the web sources it used.",
        goodFor: ["current events and quick research", "answers with web citations", "comparing products"],
        watchOut: "Cited sources can still be misread. Open the links for anything important.",
        tags: "search engine web research citations sources news current answers"
    },

    // ---------- Research ----------
    {
        id: "notebooklm", name: "NotebookLM", maker: "Google", url: "https://notebooklm.google.com",
        category: "Research", pricing: "freemium", access: ["Web", "Mobile"], api: false, local: false,
        aliases: ["notebooklm", "notebook lm"],
        summary: "Research notebook that answers questions using only the documents you upload, with citations, and can turn them into audio overviews.",
        goodFor: ["studying from your own notes and readings", "grounded Q&A over PDFs", "audio summaries"],
        watchOut: "It only knows the sources you add, so it will not fill gaps from the web.",
        tags: "research study notes pdf documents sources citations summarize grounded podcast audio overview exam reading class"
    },
    {
        id: "elicit", name: "Elicit", maker: "Elicit", url: "https://elicit.com",
        category: "Research", pricing: "freemium", access: ["Web"], api: false, local: false,
        aliases: ["elicit"],
        summary: "Research assistant that finds academic papers and pulls their findings into comparison tables.",
        goodFor: ["literature reviews", "extracting data from papers", "finding related studies"],
        watchOut: "Extraction can miss details. Spot-check the original papers.",
        tags: "research academic papers literature review science studies extract table systematic"
    },
    {
        id: "consensus", name: "Consensus", maker: "Consensus", url: "https://consensus.app",
        category: "Research", pricing: "freemium", access: ["Web"], api: false, local: false,
        aliases: ["consensus", "consensus app"],
        summary: "Search engine that answers questions from peer-reviewed research and shows what the studies found.",
        goodFor: ["evidence-based answers", "finding studies on a question", "student research papers"],
        watchOut: "Covers published research, not news or industry reports.",
        tags: "research academic papers peer reviewed science evidence studies citations health"
    },
    {
        id: "semantic-scholar", name: "Semantic Scholar", maker: "Allen Institute for AI", url: "https://www.semanticscholar.org",
        category: "Research", pricing: "free", access: ["Web"], api: true, local: false,
        aliases: ["semantic scholar"],
        summary: "Free academic search engine with short AI paper summaries and a free public API.",
        goodFor: ["finding and tracking papers", "one-line paper summaries", "building research tools on its API"],
        watchOut: "Summaries are short; read the paper before citing it.",
        tags: "research academic papers search citations free api scholar literature"
    },

    // ---------- Coding ----------
    {
        id: "github-copilot", name: "GitHub Copilot", maker: "GitHub", url: "https://github.com/features/copilot",
        category: "Coding", pricing: "freemium", access: ["VS Code", "JetBrains", "GitHub"], api: false, local: false,
        aliases: ["github copilot", "gh copilot", "copilot for code"],
        summary: "AI pair programmer that suggests and edits code in VS Code, JetBrains IDEs and on GitHub.",
        goodFor: ["code completion", "explaining unfamiliar code", "writing tests"],
        watchOut: "Review every suggestion: it can be wrong or insecure. Verified students can get extra access through GitHub Education.",
        tags: "coding programming code completion ide vscode developer software engineering debug tests python java javascript student"
    },
    {
        id: "cursor", name: "Cursor", maker: "Anysphere", url: "https://cursor.com",
        category: "Coding", pricing: "freemium", access: ["Desktop"], api: false, local: false,
        aliases: ["cursor", "cursor ide", "cursor editor"],
        summary: "AI-first code editor, built on VS Code, that can plan and make changes across a whole codebase.",
        goodFor: ["multi-file edits", "chatting with your codebase", "refactoring"],
        watchOut: "Large agent edits need careful review and good tests.",
        tags: "coding programming editor ide agent codebase refactor developer software engineering"
    },
    {
        id: "claude-code", name: "Claude Code", maker: "Anthropic", url: "https://claude.com/product/claude-code",
        category: "Coding", pricing: "paid", access: ["Terminal", "IDE", "Web"], api: true, local: false,
        aliases: ["claude code"],
        summary: "Agentic coding tool that reads your repository, edits files, runs commands and tests, and opens pull requests.",
        goodFor: ["multi-step coding tasks", "fixing failing tests", "working across a large repo"],
        watchOut: "Needs a paid Claude plan or API usage. Review changes before merging.",
        tags: "coding programming agent terminal cli repository tests pull request developer software engineering automation"
    },
    {
        id: "replit", name: "Replit", maker: "Replit", url: "https://replit.com",
        category: "Coding", pricing: "freemium", access: ["Web", "Mobile"], api: false, local: false,
        aliases: ["replit", "replit agent"],
        summary: "Browser-based coding environment with an AI agent that builds and deploys apps from a description.",
        goodFor: ["prototypes with no setup", "learning to code", "deploying small web apps"],
        watchOut: "Agent usage and hosting can add costs on paid plans.",
        tags: "coding programming browser prototype app builder deploy hosting beginner learn no setup web app"
    },

    // ---------- Data & analytics ----------
    {
        id: "julius", name: "Julius AI", maker: "Julius AI", url: "https://julius.ai",
        category: "Data & analytics", pricing: "freemium", access: ["Web"], api: false, local: false,
        aliases: ["julius", "julius ai"],
        summary: "Chat with spreadsheets and data files to get analyses, statistics and charts.",
        goodFor: ["quick analysis of CSV and Excel files", "charts without code", "statistics homework"],
        watchOut: "Check the generated code and numbers before you present them.",
        tags: "data analytics analysis spreadsheet excel csv charts statistics visualization no code business analyst"
    },
    {
        id: "colab", name: "Google Colab", maker: "Google", url: "https://colab.research.google.com",
        category: "Data & analytics", pricing: "freemium", access: ["Web"], api: false, local: false,
        aliases: ["colab", "google colab", "colaboratory"],
        summary: "Hosted Jupyter notebooks in the browser with AI coding help and access to GPUs.",
        goodFor: ["Python data analysis", "training small ML models", "sharing notebooks"],
        watchOut: "Free sessions time out and GPU access is limited.",
        tags: "data analytics python notebook jupyter machine learning ml gpu pandas sql student coding model training"
    },
    {
        id: "power-bi", name: "Power BI Copilot", maker: "Microsoft", url: "https://www.microsoft.com/power-platform/products/power-bi",
        category: "Data & analytics", pricing: "paid", access: ["Web", "Windows"], api: true, local: false,
        aliases: ["power bi", "powerbi", "power bi copilot"],
        summary: "Microsoft's business intelligence tool; Copilot drafts report pages, writes DAX and summarizes dashboards.",
        goodFor: ["business dashboards", "reports for managers", "DAX help"],
        watchOut: "Copilot needs paid capacity; Power BI Desktop itself is free to download.",
        tags: "data analytics business intelligence bi dashboard reports kpi dax microsoft consulting analyst visualization"
    },
    {
        id: "tableau", name: "Tableau", maker: "Salesforce", url: "https://www.tableau.com",
        category: "Data & analytics", pricing: "paid", access: ["Web", "Desktop"], api: true, local: false,
        aliases: ["tableau", "tableau ai"],
        summary: "Analytics and dashboard platform with built-in AI features that explain and explore your data.",
        goodFor: ["interactive dashboards", "data storytelling", "enterprise analytics"],
        watchOut: "Paid licenses; students can often get free access through Tableau for Students.",
        tags: "data analytics business intelligence bi dashboard visualization charts storytelling consulting analyst enterprise"
    },
    {
        id: "hex", name: "Hex", maker: "Hex Technologies", url: "https://hex.tech",
        category: "Data & analytics", pricing: "freemium", access: ["Web"], api: true, local: false,
        aliases: ["hex", "hex tech"],
        summary: "Collaborative data notebooks that mix SQL and Python, with AI that writes queries and builds charts.",
        goodFor: ["SQL analysis", "sharing data apps", "team analytics"],
        watchOut: "Most useful once it is connected to a real database or warehouse.",
        tags: "data analytics sql python notebook warehouse query team dashboard data app analyst"
    },

    // ---------- Writing ----------
    {
        id: "grammarly", name: "Grammarly", maker: "Grammarly", url: "https://www.grammarly.com",
        category: "Writing", pricing: "freemium", access: ["Web", "Desktop", "Browser extension"], api: false, local: false,
        aliases: ["grammarly"],
        summary: "Writing assistant for grammar, tone and clarity, with AI rewrites that work in most apps.",
        goodFor: ["polishing emails and essays", "tone checks", "cover letters"],
        watchOut: "Some schools restrict AI rewriting; check your course policy.",
        tags: "writing grammar spelling tone edit email essay cover letter resume proofread clarity"
    },
    {
        id: "notion-ai", name: "Notion AI", maker: "Notion", url: "https://www.notion.com/product/ai",
        category: "Writing", pricing: "paid", access: ["Web", "Desktop", "Mobile"], api: false, local: false,
        aliases: ["notion ai", "notion"],
        summary: "AI inside Notion that summarizes notes, drafts documents and answers questions about your workspace.",
        goodFor: ["meeting notes and summaries", "team wikis", "drafting docs"],
        watchOut: "Full AI features need a paid plan.",
        tags: "writing notes summarize docs wiki workspace productivity meeting notes team project management"
    },
    {
        id: "quillbot", name: "QuillBot", maker: "QuillBot (Learneo)", url: "https://quillbot.com",
        category: "Writing", pricing: "freemium", access: ["Web", "Browser extension"], api: false, local: false,
        aliases: ["quillbot", "quill bot"],
        summary: "Paraphrasing, summarizing and grammar tool popular with students.",
        goodFor: ["rewording sentences", "summarizing articles", "citation help"],
        watchOut: "Paraphrasing someone else's work still needs a citation.",
        tags: "writing paraphrase summarize grammar student essay citation reword"
    },

    // ---------- Design & media ----------
    {
        id: "canva", name: "Canva", maker: "Canva", url: "https://www.canva.com",
        category: "Design & media", pricing: "freemium", access: ["Web", "Desktop", "Mobile"], api: true, local: false,
        aliases: ["canva", "canva magic studio", "magic studio"],
        summary: "Design tool with AI features for images, presentations, social posts and brand kits.",
        goodFor: ["presentations and flyers", "social media graphics", "quick brand assets"],
        watchOut: "Check the license of generated images and templates before commercial use.",
        tags: "design graphics presentation slides flyer social media marketing brand logo poster images small business"
    },
    {
        id: "firefly", name: "Adobe Firefly", maker: "Adobe", url: "https://firefly.adobe.com",
        category: "Design & media", pricing: "freemium", access: ["Web", "Photoshop", "Mobile"], api: true, local: false,
        aliases: ["firefly", "adobe firefly"],
        summary: "Adobe's image and video generation models, built into Photoshop and other Creative Cloud apps.",
        goodFor: ["editing photos with generative fill", "marketing images", "brand-safe visuals"],
        watchOut: "Generative credits are limited per plan.",
        tags: "design images image generation photo editing photoshop video marketing creative commercial"
    },
    {
        id: "midjourney", name: "Midjourney", maker: "Midjourney", url: "https://www.midjourney.com",
        category: "Design & media", pricing: "paid", access: ["Web"], api: false, local: false,
        aliases: ["midjourney", "mid journey"],
        summary: "Image generator known for high-quality, stylized art.",
        goodFor: ["concept art", "mood boards", "illustrations"],
        watchOut: "Paid only. Images on lower plans are visible to others by default.",
        tags: "design images image generation art illustration concept creative"
    },
    {
        id: "gamma", name: "Gamma", maker: "Gamma", url: "https://gamma.app",
        category: "Design & media", pricing: "freemium", access: ["Web"], api: true, local: false,
        aliases: ["gamma", "gamma app"],
        summary: "Turns a prompt or outline into a presentation, document or simple web page.",
        goodFor: ["first-draft slide decks", "pitch decks", "one-page sites"],
        watchOut: "Edit the content: generated slides can be generic.",
        tags: "presentation slides deck pitch powerpoint design consulting document web page"
    },

    // ---------- Speech & audio ----------
    {
        id: "otter", name: "Otter.ai", maker: "Otter.ai", url: "https://otter.ai",
        category: "Speech & audio", pricing: "freemium", access: ["Web", "Mobile", "Zoom", "Meet", "Teams"], api: false, local: false,
        aliases: ["otter", "otter ai", "otter.ai"],
        summary: "Meeting transcription with AI notes and action items for Zoom, Google Meet and Teams.",
        goodFor: ["meeting notes", "lecture transcripts", "action items"],
        watchOut: "Tell people before you record; some states require everyone's consent.",
        tags: "speech transcription transcribe meeting notes lecture audio zoom teams record minutes action items"
    },
    {
        id: "whisper", name: "Whisper", maker: "OpenAI", url: "https://github.com/openai/whisper",
        category: "Speech & audio", pricing: "open", access: ["Python", "Command line"], api: true, local: true,
        aliases: ["whisper", "openai whisper"],
        summary: "Open-source speech-to-text model (MIT license) you can run on your own computer; it handles many languages.",
        goodFor: ["private transcription", "subtitles", "building speech apps"],
        watchOut: "Accuracy drops for low-resource languages and accents; test on your own audio.",
        tags: "speech transcription transcribe speech to text stt audio subtitles open source offline local private python developer languages"
    },
    {
        id: "elevenlabs", name: "ElevenLabs", maker: "ElevenLabs", url: "https://elevenlabs.io",
        category: "Speech & audio", pricing: "freemium", access: ["Web", "API"], api: true, local: false,
        aliases: ["elevenlabs", "eleven labs"],
        summary: "Realistic text-to-speech, voice agents and dubbing in many languages.",
        goodFor: ["voiceovers", "voice agents", "audio versions of text"],
        watchOut: "Only clone voices you have permission to use.",
        tags: "speech voice text to speech tts audio voiceover dubbing voice agent podcast"
    },
    {
        id: "descript", name: "Descript", maker: "Descript", url: "https://www.descript.com",
        category: "Speech & audio", pricing: "freemium", access: ["Desktop", "Web"], api: false, local: false,
        aliases: ["descript"],
        summary: "Edit audio and video by editing the transcript, with AI cleanup tools.",
        goodFor: ["podcast editing", "removing filler words", "video captions"],
        watchOut: "Export limits and AI features vary by plan.",
        tags: "audio video editing podcast transcript captions creator"
    },

    // ---------- Languages ----------
    {
        id: "google-translate", name: "Google Translate", maker: "Google", url: "https://translate.google.com",
        category: "Languages", pricing: "free", access: ["Web", "Mobile"], api: true, local: false,
        aliases: ["google translate"],
        summary: "Free translation for over 200 languages, including Twi (Akan), Ewe and Ga, with camera and conversation modes.",
        goodFor: ["everyday translation", "Twi and other African languages", "reading signs with the camera"],
        watchOut: "Quality for lower-resource languages such as Twi is uneven; have a fluent speaker check anything important.",
        tags: "translation translate language languages twi akan ghana african ewe ga english multilingual"
    },
    {
        id: "deepl", name: "DeepL", maker: "DeepL", url: "https://www.deepl.com",
        category: "Languages", pricing: "freemium", access: ["Web", "Desktop", "Mobile"], api: true, local: false,
        aliases: ["deepl", "deepl write"],
        summary: "High-quality translation for major world languages, plus DeepL Write for editing.",
        goodFor: ["translating documents", "natural-sounding European languages", "business translation"],
        watchOut: "Covers fewer languages than Google Translate; check that yours is listed.",
        tags: "translation translate language documents business european writing edit"
    },
    {
        id: "khaya", name: "Khaya", maker: "GhanaNLP", url: "https://ghananlp.org",
        category: "Languages", pricing: "freemium", access: ["Mobile", "API"], api: true, local: false,
        aliases: ["khaya", "ghananlp", "ghana nlp"],
        summary: "Translation and speech tools for Ghanaian and other African languages, including Twi, Ga and Ewe, from the GhanaNLP community.",
        goodFor: ["Twi to English translation", "Ghanaian language apps", "African language research"],
        watchOut: "A smaller project than the big platforms; check API terms and limits before building on it.",
        tags: "translation translate language twi akan ghana african ewe ga low resource community api speech"
    },
    {
        id: "nllb", name: "NLLB-200", maker: "Meta AI", url: "https://github.com/facebookresearch/fairseq/tree/nllb",
        category: "Languages", pricing: "open", access: ["Python", "Hugging Face"], api: true, local: true,
        aliases: ["nllb", "nllb-200", "nllb 200", "no language left behind"],
        summary: "Open translation model covering 200 languages, including Twi and many other African languages.",
        goodFor: ["research on low-resource languages", "offline translation experiments", "benchmarking"],
        watchOut: "The model weights are CC-BY-NC: research and non-commercial use only.",
        tags: "translation translate language model open weights twi akan african low resource research offline local machine translation hugging face"
    },

    // ---------- Maps & GIS ----------
    {
        id: "arcgis", name: "ArcGIS", maker: "Esri", url: "https://www.esri.com",
        category: "Maps & GIS", pricing: "paid", access: ["Web", "Desktop"], api: true, local: false,
        aliases: ["arcgis", "esri", "arcgis pro", "arcgis online"],
        summary: "Professional GIS platform with GeoAI tools and pretrained models for imagery, mapping and spatial analysis.",
        goodFor: ["emergency and hurricane maps", "spatial analysis", "public dashboards"],
        watchOut: "Paid licenses; many universities give students access.",
        tags: "gis maps mapping spatial geography hurricane flood disaster emergency shelters risk imagery dashboard geoai government"
    },
    {
        id: "qgis", name: "QGIS", maker: "QGIS project", url: "https://qgis.org",
        category: "Maps & GIS", pricing: "open", access: ["Desktop"], api: true, local: true,
        aliases: ["qgis"],
        summary: "Free, open-source desktop GIS for maps and spatial analysis; plugins add machine learning tools.",
        goodFor: ["free GIS analysis", "flood and risk maps", "working offline with local data"],
        watchOut: "Steeper learning curve than web map tools.",
        tags: "gis maps mapping spatial geography flood hurricane risk open source free offline local desktop python"
    },
    {
        id: "earth-engine", name: "Google Earth Engine", maker: "Google", url: "https://earthengine.google.com",
        category: "Maps & GIS", pricing: "freemium", access: ["Web", "Python"], api: true, local: false,
        aliases: ["earth engine", "google earth engine", "gee"],
        summary: "Cloud platform with a large catalog of satellite imagery and tools to analyze it at scale, including machine learning.",
        goodFor: ["satellite imagery analysis", "flood and land-cover change", "climate research"],
        watchOut: "Free for research and non-commercial use; commercial use is paid.",
        tags: "gis satellite imagery remote sensing earth climate flood hurricane land cover machine learning python research"
    },

    // ---------- Operations ----------
    {
        id: "or-tools", name: "Google OR-Tools", maker: "Google", url: "https://developers.google.com/optimization",
        category: "Operations", pricing: "open", access: ["Python", "Java", "C++", "C#"], api: true, local: true,
        aliases: ["or-tools", "ortools", "or tools", "cp-sat", "cp sat"],
        summary: "Open-source optimization library (Apache 2.0) for scheduling, routing and assignment problems, including the CP-SAT solver.",
        goodFor: ["shift and staff scheduling", "delivery routing", "matching people to tasks"],
        watchOut: "It is a developer library, not an app; you write the model in code.",
        tags: "operations scheduling schedule shifts staff roster caregiver homecare routing optimization constraint solver assignment logistics python java open source developer"
    },
    {
        id: "reclaim", name: "Reclaim.ai", maker: "Reclaim.ai", url: "https://reclaim.ai",
        category: "Operations", pricing: "freemium", access: ["Web", "Google Calendar", "Outlook"], api: false, local: false,
        aliases: ["reclaim", "reclaim ai", "reclaim.ai"],
        summary: "AI calendar assistant that schedules tasks, habits and meetings around your priorities.",
        goodFor: ["protecting focus time", "scheduling tasks automatically", "team meeting times"],
        watchOut: "Works best when your whole calendar lives in Google or Outlook.",
        tags: "operations calendar scheduling time management productivity tasks meetings planner student"
    },
    {
        id: "zapier", name: "Zapier", maker: "Zapier", url: "https://zapier.com",
        category: "Operations", pricing: "freemium", access: ["Web"], api: true, local: false,
        aliases: ["zapier"],
        summary: "Connects thousands of apps to automate work, with AI steps and agents.",
        goodFor: ["automating repetitive admin", "connecting forms, email and spreadsheets", "small business workflows"],
        watchOut: "Costs grow with the number of tasks run each month.",
        tags: "operations automation workflow integration no code business small business email forms spreadsheets agents productivity"
    },

    // ---------- Commerce ----------
    {
        id: "shopify-magic", name: "Shopify Magic and Sidekick", maker: "Shopify", url: "https://www.shopify.com/magic",
        category: "Commerce", pricing: "paid", access: ["Shopify admin"], api: false, local: false,
        aliases: ["shopify magic", "shopify sidekick", "sidekick", "shopify ai"],
        summary: "AI built into Shopify: product descriptions, marketing email copy, and the Sidekick assistant for store tasks.",
        goodFor: ["writing product descriptions", "store setup help", "marketing emails"],
        watchOut: "Included with Shopify plans, so it needs a Shopify store.",
        tags: "commerce ecommerce shopify store online store product descriptions copywriting seo marketing email small business"
    },

    // ---------- Open models ----------
    {
        id: "ollama", name: "Ollama", maker: "Ollama", url: "https://ollama.com",
        category: "Open models", pricing: "open", access: ["Desktop", "Command line"], api: true, local: true,
        aliases: ["ollama"],
        summary: "Runs open models such as Llama, Gemma and Mistral on your own computer, with a local API.",
        goodFor: ["private AI on your laptop", "offline prototyping", "testing open models"],
        watchOut: "Each model has its own license; check it before commercial use.",
        tags: "open models local offline private llm llama gemma mistral developer api self hosted laptop"
    },
    {
        id: "lm-studio", name: "LM Studio", maker: "Element Labs", url: "https://lmstudio.ai",
        category: "Open models", pricing: "free", access: ["Desktop"], api: true, local: true,
        aliases: ["lm studio", "lmstudio"],
        summary: "Desktop app to download open models and chat with them offline.",
        goodFor: ["trying open models with no code", "offline chat", "private documents"],
        watchOut: "Needs a reasonably powerful computer for larger models.",
        tags: "open models local offline private llm desktop chat no code"
    },
    {
        id: "hugging-face", name: "Hugging Face", maker: "Hugging Face", url: "https://huggingface.co",
        category: "Open models", pricing: "freemium", access: ["Web", "Python"], api: true, local: false,
        aliases: ["hugging face", "huggingface", "hf"],
        summary: "Hub of open models, datasets and demo apps (Spaces), plus libraries such as Transformers.",
        goodFor: ["finding open models and datasets", "fine-tuning", "sharing ML demos"],
        watchOut: "Licenses vary by model and dataset; read each card.",
        tags: "open models datasets machine learning ml fine tuning transformers python research developer api low resource languages spaces"
    }
];

export default tools;

export const toolById = (id) => tools.find((tool) => tool.id === id) || null;
