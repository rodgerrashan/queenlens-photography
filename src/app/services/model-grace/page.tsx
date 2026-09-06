import Intro from "@/components/ServicesCat/intro";
import Reachout from "@/components/ServicesCat/Reachout";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Copyrights from "@/components/Copyrights";
import Packages from "@/components/ServicesCat/Packages";
import casualClicksPricings from "../../../../public/data/services/ModelGracePricings.json";
import WhatsAppButton from "@/components/Whatsapputton";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Model Photography in Sri Lanka | Queenlens",
    description: "Elevate your portfolio with professional model and fashion photography by Queenlens in Sri Lanka. Fashion-forward, creative imagery tailored to you.",
    alternates: { canonical: "/services/model-grace" },
};

export default function ModelGrace() {

    return (
        <>

        <main>

        <Header />

<Intro
    title="Model Grace"
    description="Model Grace brings timeless charm and versatility to every shoot with her graceful poses and expressive features"
/>

<Packages packages={casualClicksPricings} />
<Reachout
    heading="Let’s create your signature look"
    description="From high-fashion poses to timeless glamour, we’ll help you build a standout portfolio that captures your unique style and beauty."
    buttonText="Book your shoot now"
    buttonLink="/contact"
/>

<Footer />
<Copyrights />
<WhatsAppButton/>


        </main>
            
        </>
    );
}
