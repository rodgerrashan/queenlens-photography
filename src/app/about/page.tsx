
import React from 'react';
import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Copyrights from '@/components/Copyrights';
import Intro from '@/components/About/Intro';
import Slogen from '@/components/About/slogen';
// import OurTeam from '@/components/About/OurTeam';
import Why from '@/components/About/Why';
import WhatsAppButton from '@/components/Whatsapputton';
import BehindScenes from '@/components/About/BehindScene';
// import Image from 'next/image';

// import PromoPopup from '@/components/PromoPopUp';

export const metadata: Metadata = {
    title: "About Queenlens Photography | Sri Lanka's Storytellers",
    description: "Meet the team behind Queenlens Photography, a Sri Lanka based studio dedicated to capturing weddings, portraits and events with creativity and professionalism.",
    alternates: { canonical: "/about" },
};

const AboutPage = () => {
    return (
        <div>

            <main>
            <Header/>
            {/* <PromoPopup/> */}
            <Slogen/>
            <Intro/>
            <BehindScenes/>
            {/* <OurTeam/> */}
            
            <Why/>
            <Footer/>
            <Copyrights/>
            <WhatsAppButton/>

            </main>
            
            
        </div>
    );
};

export default AboutPage;



  