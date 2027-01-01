import GitaraLayout from "../GitaraLayout";
import About from "@/components/home/About";
import Approach from "@/components/home/Approach";
import ClientMarquee from "@/components/home/ClientMarquee";
import CTA from "@/components/home/CTA";
import Experience from "@/components/home/Experience";
import Hero from "@/components/home/Hero";
import ImageMarquee from "@/components/home/ImageMarquee";
import Portfolio from "@/components/home/Portfolio";
import ProfilePhoto from "@/components/home/ProfilePhoto";
import QuoteGallery from "@/components/home/QuoteGallery";
import Recognition from "@/components/home/Recognition";
import Services from "@/components/home/Services";
import Tools from "@/components/home/Tools";

export default function HomePage() {
  return (
    <>
      <Hero />
      <div className="canvas-curtain relative z-10 border-t border-line">
        <GitaraLayout
          slots={{
            profile: <ProfilePhoto />,
            approach: <Approach />,
            clients: <ClientMarquee />,
            work: <Portfolio />,
            about: <About />,
            services: <Services />,
            creativity: <QuoteGallery />,
            experience: <Experience />,
            certificates: <ImageMarquee />,
            tools: <Tools />,
            recognition: <Recognition />,
            cta: <CTA />,
          }}
        />
      </div>
    </>
  );
}
