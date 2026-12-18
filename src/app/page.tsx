import Hero from "@/components/Hero";
import SolutionsSection from "@/components/SolutionsSection";
import WorkProcess from "@/components/WorkProcess";
import PricingTable from "@/components/PricingTable";
import LocalCoverageSection from "@/components/LocalCoverageSection";
import ReviewsScroll from "@/components/ReviewsScroll";
import FAQs from "@/components/FAQs";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="relative min-h-screen w-full overflow-x-clip bg-[#000000] text-[#FFFFFF] selection:bg-[#FF005C] selection:text-[#000000]">
      <main className="relative flex flex-col w-full overflow-x-clip">
        <Hero />
        <SolutionsSection />
        <WorkProcess />
        <PricingTable />
        <LocalCoverageSection />
        <ReviewsScroll />
        <FAQs />
      </main>

      <Footer />
    </div>
  );
}
