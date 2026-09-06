import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Copyrights from '@/components/Copyrights';
import Intro from '@/components/Services/Intro';
import Faq from '@/components/Services/Faq';
import WhatsAppButton from '@/components/Whatsapputton';
import OtherServices from '@/components/Services/OtherServices';
import type { Metadata } from 'next';
// import PromoPopup from '@/components/PromoPopUp';

export const metadata: Metadata = {
    title: "Photography Services in Sri Lanka | Queenlens",
    description: "Explore Queenlens Photography services in Sri Lanka: weddings, couple shoots, baby and birthday photography, graduations, model shoots and events. Tailored packages available.",
    alternates: { canonical: "/services" },
};





const ServicePage = () => {

    return (
        <>

      <main>
      <div>
            <Header/>
            {/* <PromoPopup/> */}
            <Intro/>
            <OtherServices />
           
            <section id="faq">
            <Faq/>
            
        
      </section>
           

            <Footer/>
            <Copyrights/>
            <WhatsAppButton/>
            
        </div>
        
        
      </main>
      
        
        </>
        
    );
};

export default ServicePage;



  