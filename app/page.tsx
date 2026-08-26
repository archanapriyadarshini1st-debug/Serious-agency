import { Hero } from "@/components/sections/hero";
import { Work } from "@/components/sections/work";
import { Lab } from "@/components/sections/lab";
import { Studio } from "@/components/sections/studio";
import { Capabilities } from "@/components/sections/capabilities";
import { Stats } from "@/components/sections/stats";
import { Process } from "@/components/sections/process";
import { Testimonials } from "@/components/sections/testimonials";
import { Faq } from "@/components/sections/faq";
import { Contact } from "@/components/sections/contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Work />
      <Lab />
      <Studio />
      <Capabilities />
      <Stats />
      <Process />
      <Testimonials />
      <Faq />
      <Contact />
    </>
  );
}
