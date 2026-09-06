import React from 'react';
import type { Metadata } from 'next';
import Header from '@/components/Header';
import Carousel from '@/components/home/Carosel';
import Portfolio from '@/components/home/Portfolio';
import BooksAreOpen from '@/components/home/BooksAreOpen';
// import Discounts from '@/components/home/Discounts';
import OurServices from '@/components/home/OurServices';
import TestimonialCarousel from '@/components/home/TestimonialCarousel';
import InstaLink from '@/components/home/InstaLink';
import AboutAtHome from '@/components/home/AboutAtHome';
import Footer from '@/components/Footer';
import Copyrights from '@/components/Copyrights';
import WhatsAppButton from '@/components/Whatsapputton';
// import PromoPopup from '@/components/PromoPopUp';

export const metadata: Metadata = {
  title: "Wedding & Portrait Photographers in Sri Lanka",
  description:
    "QueenLens offers professional wedding, portrait, and event photography in Sri Lanka. Capture your best moments with a touch of elegance.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "QueenLens | Professional Photography Services in Sri Lanka",
    description:
      "Capture your best moments with QueenLens - specializing in wedding, event, and portrait photography in Sri Lanka.",
    url: "/",
  },
};

const Home: React.FC = () => {
  return (
    <main>
      <Header />
      {/* <PromoPopup /> */}
      <Carousel />
      <Portfolio />
      <BooksAreOpen />
      {/* <Discounts/> */}
      <OurServices />
      <TestimonialCarousel />
      <InstaLink />
      <AboutAtHome />
      <Footer />
      <Copyrights />
      <WhatsAppButton />
    </main>
  );
};

export default Home;
