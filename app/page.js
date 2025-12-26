import KHero from "@/components/home/k-hero";
import KInfiniteScroll from "@/components/home/k-infinite-scroll";
import KServices from "@/components/home/k-services";
import KFAQ from "@/components/home/k-faq";
import KFooter from "@/components/layout/k-footer";

export default function Home() {
  return (
    <main className="bg-black min-h-screen">
      <KHero />
      <KInfiniteScroll />
      <KServices />
      <KFAQ />
      <KFooter />
    </main>
  );
}
