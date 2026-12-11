import { HashRouter, Routes, Route } from "react-router-dom";
import Layout from "@/app/Layout";
import Home from "@/pages/Home";
import Ask from "@/pages/Ask";
import AssistantPage from "@/pages/AssistantPage";
import Brief from "@/pages/Brief";
import Catalog from "@/pages/Catalog";
import ToolPage from "@/pages/ToolPage";
import Compare from "@/pages/Compare";
import Method from "@/pages/Method";
import NotFound from "@/pages/NotFound";

// Hash routing so deep links work on GitHub Pages
const App = () => (
    <HashRouter>
        <Routes>
            <Route path="/" element={<Layout />}>
                <Route index element={<Home />} />
                <Route path="ask" element={<Ask />} />
                <Route path="assistant" element={<AssistantPage />} />
                <Route path="brief" element={<Brief />} />
                <Route path="catalog" element={<Catalog />} />
                <Route path="tool/:id" element={<ToolPage />} />
                <Route path="compare" element={<Compare />} />
                <Route path="method" element={<Method />} />
                <Route path="*" element={<NotFound />} />
            </Route>
        </Routes>
    </HashRouter>
);

export default App;
