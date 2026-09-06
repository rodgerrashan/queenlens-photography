
import Intro from "@/components/ServicesCat/intro";
import Reachout from "@/components/ServicesCat/Reachout";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Copyrights from "@/components/Copyrights";
import Packages from "@/components/ServicesCat/Packages";
import weddingShootsPricings from "../../../../public/data/services/garduationFramesPricings.json";
import WhatsAppButton from "@/components/Whatsapputton";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Graduation Photography in Sri Lanka | Queenlens",
    description: "Mark your academic milestones with stunning graduation photography by Queenlens in Sri Lanka. Perfect for keepsakes and announcements.",
    alternates: { canonical: "/services/graduation-frames" },
};

export default function GraduationFrames() {

    return(
        <>

        <main>
        <Header/>

<Intro
title="Graduation Frames"
description="Celebrate your academic achievements with our premium graduation photography services. We specialize in capturing the pride, joy, and excitement of your big day, creating timeless memories that you can cherish forever."
/>

<Packages packages={weddingShootsPricings} showPrices={false} />
<Reachout

heading="Ready to commemorate your graduation in style?"
description="Let us help you preserve the memories of your special day with stunning photographs that showcase your success and hard work. Reach out to us today to book your session!"
buttonText="Contact Us"
buttonLink="/contact"
/>

<Footer/>
<Copyrights/>
<WhatsAppButton/>



        </main>



            

        </>
    );
}