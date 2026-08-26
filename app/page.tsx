import { Hero } from "@/components/sections/hero";
import { Work } from "@/components/sections/work";
import { Studio } from "@/components/sections/studio";
import { Capabilities } from "@/components/sections/capabilities";
import { Stats } from "@/components/sections/stats";
import { Process } from "@/components/sections/process";
import { Contact } from "@/components/sections/contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Work />
      <Studio />
      <Capabilities />
      <Stats />
      <Process />
      <Contact />
    </>
  );
}
