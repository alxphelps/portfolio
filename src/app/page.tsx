import { Hero } from "@/components/landing/hero";
import { About } from "@/components/landing/about";
import { TrustStrip } from "@/components/landing/trust-strip";
import { DeploymentArchitecture } from "@/components/landing/deployment-architecture";
import { Experience } from "@/components/landing/experience";
import { ContactCta } from "@/components/landing/contact-cta";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <TrustStrip />
      <DeploymentArchitecture />
      <Experience />
      <ContactCta />
    </>
  );
}
