
import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Copyrights from '@/components/Copyrights';
import ThankYou from '@/components/Thanku/ThankYou';
import WhatsAppButton from '@/components/Whatsapputton';
// import BackButton from '@/components/BackButton';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Thank You",
    description: "Thank you for reaching out to Queenlens Photography. We appreciate your interest and will respond to your inquiry as soon as possible.",
    robots: { index: false, follow: true },
    alternates: { canonical: "/thank-you" },
};

const ContactPage = () => {

    return (
        <>

        <main>
            <div>
            <Header/>
            {/* <BackButton/> */}
            <ThankYou/>

            <Footer/>
            <Copyrights/>
            <WhatsAppButton/>
            
        </div>

        </main>
        
        </>

        
        
    );
};

export default ContactPage;



  