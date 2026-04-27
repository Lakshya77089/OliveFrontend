import { HeroContent } from "./HeroContent";
import { Navbar } from "./Navbar";
import { PhoneMockup } from "./PhoneMockup";

export function Hero() {
  return (
    <section className="mt-4 md:mt-8 mb-10 md:mb-24 2xl:max-w-7xl px-4 md:px-8 mx-auto">
      <div className="border relative border-neutral-200 rounded-2xl bg-[linear-gradient(180deg,_#F5FAF6_0%,_#F5FAF6_100%)] overflow-hidden">
        <div className="relative w-full z-10">
          <div className="pb-8 md:pb-12 p-2 md:p-4">
            <Navbar />
          </div>
          <HeroContent />
          <PhoneMockup />
          <div className="h-12 md:h-20" />
        </div>
      </div>
    </section>
  );
}
