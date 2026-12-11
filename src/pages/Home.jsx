import { useMemo } from "react";
import { evaluate } from "@/lib/evaluate";
import Hero from "@/pages/home/Hero";
import Coverage from "@/pages/home/Coverage";
import MeetNyansa from "@/pages/home/MeetNyansa";
import Features from "@/pages/home/Features";
import HowItWorks from "@/pages/home/HowItWorks";
import Guides from "@/pages/home/Guides";
import Proof from "@/pages/home/Proof";
import Faq from "@/pages/home/Faq";
import Cta from "@/pages/home/Cta";

// The landing page. The benchmark runs once here (a few ms) so the numbers are always live.
const Home = () => {
    const bench = useMemo(() => evaluate({ lens: "student" }), []);
    return (
        <>
            <Hero bench={bench} />
            <Coverage />
            <MeetNyansa />
            <Features />
            <HowItWorks />
            <Guides />
            <Proof bench={bench} />
            <Faq />
            <Cta />
        </>
    );
};

export default Home;
