import { useMemo } from "react";
import { evaluate } from "@/lib/evaluate";
import Hero from "@/pages/home/Hero";
import ProductShot from "@/pages/home/ProductShot";
import Coverage from "@/pages/home/Coverage";
import Features from "@/pages/home/Features";
import HowItWorks from "@/pages/home/HowItWorks";
import Guides from "@/pages/home/Guides";
import Proof from "@/pages/home/Proof";
import Cta from "@/pages/home/Cta";

// The landing page. The benchmark runs once here (a few ms) so the numbers are always live.
const Home = () => {
    const bench = useMemo(() => evaluate({ lens: "student" }), []);
    return (
        <>
            <Hero bench={bench} />
            <ProductShot />
            <Coverage />
            <Features />
            <HowItWorks />
            <Guides />
            <Proof bench={bench} />
            <Cta />
        </>
    );
};

export default Home;
