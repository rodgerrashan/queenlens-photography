import Intro from "@/components/ServicesCat/intro";
import Reachout from "@/components/ServicesCat/Reachout";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Copyrights from "@/components/Copyrights";
import Packages from "@/components/ServicesCat/Packages";
import coupleMemoriesPricings from "../../../../public/data/services/coupleMemoriesPricings.json";
import WhatsAppButton from "@/components/Whatsapputton";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Couple Photography in Sri Lanka | Queenlens",
    description: "Capture your love story with Queenlens couple photography in Sri Lanka. Perfect for engagements, pre-shoots or celebrating your bond.",
    alternates: { canonical: "/services/couple-memories" },
};

export default function CoupleMemories() {

    return (
        <>

        <main>

        <Header />

<Intro
    title="Couple Memories"
    description="Celebrate your love story with our Couple Memories photography. From candid moments to timeless portraits, we capture the essence of your bond with creativity and care."
/>

<Packages packages={coupleMemoriesPricings} />

<Reachout
    heading="Ready to capture your love story?"
    description="Let us help you preserve the special moments of your journey together. Reach out to us to create memories that will last a lifetime."
    buttonText="Contact Us"
    buttonLink="/contact"
/>

<Footer />
<Copyrights />
<WhatsAppButton/>



        </main>
            
        </>
    );
}
