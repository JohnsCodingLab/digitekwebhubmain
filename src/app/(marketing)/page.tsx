import Hero from "@/src/components/sections/Hero";
import About from "@/src/components/sections/About";
import SolutionsGrid from "@/src/components/sections/SolutionsGrid";
import ProjectsShowcase from "@/src/components/sections/ProjectsShowcase";
import WhyChooseUs from "@/src/components/sections/WhyChooseUs";
import Testimonials from "@/src/components/sections/Testimonials";
import Partners from "@/src/components/sections/Partners";
import GetQuote from "@/src/components/sections/GetQuote";
import BookingCta from "@/src/components/sections/BookingCta";

export default function Home() {
    return (
        <div className="max-w-[2000px] mx-auto overflow-x-hidden">
            <Hero />
            <About />
            <SolutionsGrid limit={6} />
            <ProjectsShowcase />
            <WhyChooseUs />
            <Testimonials />
            <Partners />
            <GetQuote />
            <BookingCta />
        </div>
    );
}
