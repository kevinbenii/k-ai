import Header from "./components/header/Header";
import { KbBar } from "./kb/KbChrome.jsx";
import Footer from "./components/footer/Footer";
import { Outlet } from "react-router-dom";
import { Toaster } from "react-hot-toast";

// Header, page, footer
const Layout = () => {
    return (
        <div id="content" data-kb-project="kai">
            <KbBar project="kai" />
            <Header />
            <main>
                <Outlet />
            </main>
            <Footer />

            {/* Pop-up messages (React Hot Toast) */}
            <Toaster
                position="top-center"
                toastOptions={{
                    style: {
                        background: "#121829",
                        color: "#f3f4fa",
                        border: "1px solid rgba(243, 244, 250, 0.08)"
                    }
                }} />
        </div>
    );
};

export default Layout;
