import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Copyrights from '@/components/Copyrights';
import SubHeading from '@/components/gallery/subheading';
import AdMsg from '@/components/gallery/adMsg';
import MasonryGallery from '@/components/gallery/masonryGallery';
// import Image from 'next/image';
import MoreShots from '@/components/gallery/moreShots';
import WhatsAppButton from '@/components/Whatsapputton';
// import QueenlensGalleryUpdate from '@/components/gallery/galleryUpdate';

import section1_images from '../../../public/data/gallery/galleryLayout1.json';
import section2_images from '../../../public/data/gallery/galleryLayout2.json';
// Latest photos, ranked best-first (top half / second half)
import section4_images from '../../../public/data/gallery/galleryLayout4.json';
import section5_images from '../../../public/data/gallery/galleryLayout5.json';
// import section3_images from '../../../public/data/gallery/galleryLayout3.json';

import type { Metadata } from 'next';

// import PromoPopup from '@/components/PromoPopUp';

export const metadata: Metadata = {
  title: "Photography Gallery | Sri Lanka Wedding & Portrait Shots",
  description: "Browse the Queenlens Photography gallery: wedding, couple, baby, birthday, graduation and event photos captured across Sri Lanka.",
  alternates: { canonical: "/gallery" },
};

type HomeProps = object;

const Gallery: React.FC<HomeProps> = () => {
  // interface GalleryImage {
  //   id: number;
  //   src: string;
  //   width: number;
  //   height: number;
  //   alt: string;
  //   blurDataURL: string;
  // }



  return (
    <>

    <main>
    <Header/>
    {/* <PromoPopup/> */}
    <SubHeading/>

    {/* "Gallery update coming soon" banner — hidden now that the new photos are live */}
    {/* <QueenlensGalleryUpdate/> */}

{/* Latest work — best new photos first */}
    <div className = "container mx-auto py-2 px-4 max-w-5xl ">
    <MasonryGallery
      images={section4_images}
      columnsCountBreakPoints={{ 640: 2, 900: 3}}
      gapSize={12}
      animateLoad={true}
    />
    </div>

    {/* Uncomment this section if you want to add a third section later */}

    {/* Section 03
    <div className = "container mx-auto py-2 px-4 max-w-5xl ">
    <MasonryGallery
      images={section3_images}
      columnsCountBreakPoints={{ 640: 2, 900: 3}}
      gapSize={12}
      animateLoad={true}
    />
    </div>
 */}

{/* Section 01 */}
    <div className = "container mx-auto py-2 px-4 max-w-5xl ">
    <MasonryGallery
      images={section1_images}
      columnsCountBreakPoints={{ 640: 2, 900: 3}}
      gapSize={12}
      animateLoad={true}
    />
    </div>
    <section>
    <AdMsg 
        title="Inspired? Let’s Create Your Story!"
        description="Found a style that resonates? Let’s chat about how we can capture your unique moments just like these."
        button_text="Inquire Now"
        bg_image="/images/ads/ads-bg-1.jpg"
      />

    </section>

{/* Section 02 */}
    <div className = "container mx-auto py-2 px-4 max-w-5xl ">
    <MasonryGallery
      images={section2_images}
      columnsCountBreakPoints={{ 640: 2, 900: 3}}
      gapSize={16}
      animateLoad={true}
    />
    </div>

{/* Latest work — rest of the new photos */}
    <div className = "container mx-auto py-2 px-4 max-w-5xl ">
    <MasonryGallery
      images={section5_images}
      columnsCountBreakPoints={{ 640: 2, 900: 3}}
      gapSize={12}
      animateLoad={true}
    />
    </div>


    <section>
    <AdMsg 
  title="Capture Your Special Moments"
  description="Love what you see? Let’s create stunning, professional photos of your wedding, portraits, or special events. Share your vision, and let’s bring it to life through our lens!"
  button_text="Book Your Shoot Today"
  bg_image="/images/ads/ads-bg-2.jpg"
/>


    </section>


      <MoreShots/>
      <Footer/>
      <Copyrights/>
      <WhatsAppButton/>



    </main>
    
    </>
      

  );
};

export default Gallery;
