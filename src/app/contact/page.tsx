
import React, { Suspense } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Copyrights from '@/components/Copyrights';
import ContactIntro from '@/components/contact/ContactIntro';
import ContactForm from '@/components/contact/ContactForm';
import Reachus from '@/components/contact/Reachus';
import FinalNotes from '@/components/contact/FinalNotes';
import WhatsAppButton from '@/components/Whatsapputton';
// import Image from 'next/image';
import type { Metadata } from 'next';
// import PromoPopup from '@/components/PromoPopUp';

export const metadata: Metadata = {
    title: "Contact Us | Book Your Photoshoot in Sri Lanka",
    description: "Get in touch with Queenlens Photography to book your wedding, portrait or event shoot in Sri Lanka. We respond quickly via call, email or WhatsApp.",
    alternates: { canonical: "/contact" },
};

const ContactPage = () => {

    return (
        <div>

            <main>
            <Header/>
            {/* <PromoPopup/> */}
            <ContactIntro/>
            <Suspense fallback={
            <div className='h-screen w-screen bg-gray-950 flex justify-center items-center'>
                <div className='animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-black'></div>
            </div>
            }>
                <ContactForm/>
            </Suspense>
            
            

            <section id='reachus'>
            <Reachus/>

            </section>
            
            <FinalNotes/>


            <Footer/>
            <Copyrights/>
            <WhatsAppButton/>


            </main>
            
            
        </div>
    );
};

export default ContactPage;



  