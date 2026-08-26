import { Hero } from "@/components/sections/hero";
import { Manifesto } from "@/components/sections/manifesto";
import { Work } from "@/components/sections/work";
import { Lab } from "@/components/sections/lab";
import { Studio } from "@/components/sections/studio";
import { Capabilities } from "@/components/sections/capabilities";
import { Stats } from "@/components/sections/stats";
import { Process } from "@/components/sections/process";
import { Principles } from "@/components/sections/principles";
import { Testimonials } from "@/components/sections/testimonials";
import { Faq } from "@/components/sections/faq";
import { Contact } from "@/components/sections/contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Manifesto />
      <Work />
      <Lab />
      <Studio />
      <Capabilities />
      <Stats />
      <Process />
      <Principles />
      <Testimonials />
      <Faq />
      <Contact />
    </>
  );
}
