import Navbar from "@/src/components/layout/Navbar";
import Footer from "@/src/components/layout/Footer";
import { ScrollProgressBar } from "@/src/components/common/ScrollProgressBar";
import { FloatingWhatsapp } from "@/src/components/common/FloatingWhatsapp";
import { OnArrivePopup } from "@/src/components/common/OnArrivePopup";
import { ExitIntentPopup } from "@/src/components/common/ExitIntentPopup";

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <ScrollProgressBar />
            <Navbar />
            <main id="main-content">{children}</main>
            <Footer />
            <FloatingWhatsapp />
            <OnArrivePopup />
            <ExitIntentPopup />
        </>
    );
}
