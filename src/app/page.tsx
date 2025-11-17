"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import HeroLogo from '@/components/sections/hero/HeroLogo';
import SplitAbout from '@/components/sections/about/SplitAbout';
import FeatureCardThree from '@/components/sections/feature/featureCardThree/FeatureCardThree';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import BlogCardOne from '@/components/sections/blog/BlogCardOne';
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FooterSocial from '@/components/sections/footer/FooterSocial';
import { Award, BookOpen, Building, Car, Facebook, Globe, Instagram, MapPin, Sparkles, Star, Twitter, Users, Youtube } from 'lucide-react';

export default function Home() {
  return (
    <ThemeProvider
      defaultButtonVariant="shift-hover"
      defaultTextAnimation="entrance-slide"
      borderRadius="soft"
      contentWidth="large"
      sizing="medium"
      background="gradientBars"
      cardStyle="glass-elevated"
      primaryButtonStyle="layered-depth"
      secondaryButtonStyle="minimal"
      showBlurBottom={false}
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingOverlay
          navItems={[
            { name: "Destinations", id: "destinations" },
            { name: "Hotels", id: "hotels" },
            { name: "Car Rental", id: "car-rental" },
            { name: "About", id: "about" },
            { name: "Blog", id: "blog" }
          ]}
          logoSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34Qgyh3s7JYDSgc82AIVt5yiftd/uploaded-1763394256939-2t4aoilc.jpg"
          logoAlt="Euro Trip Tickets Logo"
          brandName="Euro Trip Tickets"
          button={{ text: "Book Now", href: "contact" }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroLogo
          logoText="Euro Trip Tickets"
          description="Discover the magic of Europe with our premium travel packages including hotels, car rentals, and unforgettable experiences across the continent"
          buttons={[
            { text: "Explore Packages", href: "destinations" },
            { text: "Plan Your Trip", href: "contact" }
          ]}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34Qgyh3s7JYDSgc82AIVt5yiftd/uploaded-1763394258182-t4tvsynp.jpg"
          imageAlt="Beautiful European destinations and landmarks"
          showDimOverlay={true}
        />
      </div>

      <div id="about" data-section="about">
        <SplitAbout
          title="Your European Adventure Starts Here"
          description="We specialize in creating unforgettable European travel experiences with carefully curated packages that include premium accommodations, reliable transportation, and expert local guidance."
          tag="About Us"
          tagIcon={MapPin}
          textboxLayout="default"
          bulletPoints={[
            {
              title: "Premium Accommodations",
              description: "Hand-selected hotels and boutique stays in prime European locations",
              icon: Building
            },
            {
              title: "Reliable Transportation",
              description: "Quality rental cars and seamless transfer services across Europe",
              icon: Car
            },
            {
              title: "Expert Local Guidance",
              description: "Insider knowledge and personalized recommendations for authentic experiences",
              icon: Users
            }
          ]}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34Qgyh3s7JYDSgc82AIVt5yiftd/uploaded-1763394258182-t4tvsynp.jpg"
          imageAlt="European travel destinations"
          imagePosition="right"
          buttons={[{ text: "Learn More", href: "about" }]}
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardThree
          title="Complete Travel Solutions"
          description="Everything you need for your perfect European getaway in one convenient package"
          tag="Services"
          tagIcon={Sparkles}
          textboxLayout="default"
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          features={[
            {
              id: "01",
              title: "Luxury Hotels",
              description: "Stay in carefully selected 4-5 star hotels and boutique properties in the heart of European cities",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34Qgyh3s7JYDSgc82AIVt5yiftd/uploaded-1763394259730-g92td1mm.jpg",
              imageAlt: "Luxury European hotel room"
            },
            {
              id: "02",
              title: "Premium Car Rentals",
              description: "Drive through Europe with confidence using our premium rental car fleet and comprehensive insurance",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34Qgyh3s7JYDSgc82AIVt5yiftd/uploaded-1763394261132-mjsdu4i5.jpg",
              imageAlt: "Premium rental car in Europe"
            },
            {
              id: "03",
              title: "Flight Packages",
              description: "Convenient flight bookings with flexible options and competitive prices to major European destinations",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34Qgyh3s7JYDSgc82AIVt5yiftd/uploaded-1763394262453-mnzog3g7.jpg",
              imageAlt: "European flight travel"
            },
            {
              id: "04",
              title: "Guided Tours",
              description: "Expert local guides providing authentic cultural experiences and hidden gems in every destination",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34Qgyh3s7JYDSgc82AIVt5yiftd/uploaded-1763394263604-dxoazmne.jpg",
              imageAlt: "European guided tour experience"
            }
          ]}
        />
      </div>

      <div id="destinations" data-section="destinations">
        <ProductCardTwo
          title="Popular European Destinations"
          description="Discover our most sought-after travel packages to Europe's most enchanting cities"
          tag="Destinations"
          tagIcon={Globe}
          textboxLayout="default"
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          products={[
            {
              id: "paris",
              brand: "France",
              name: "Paris Classic Package",
              price: "€1,299",
              rating: 5,
              reviewCount: "2.4k",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34Qgyh3s7JYDSgc82AIVt5yiftd/uploaded-1763394264813-w5ahoc13.jpg",
              imageAlt: "Paris travel package with Eiffel Tower",
              onProductClick: () => console.log('Paris package clicked')
            },
            {
              id: "rome",
              brand: "Italy",
              name: "Rome Heritage Tour",
              price: "€1,149",
              rating: 5,
              reviewCount: "1.8k",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34Qgyh3s7JYDSgc82AIVt5yiftd/uploaded-1763394268884-274t6eyv.jpg",
              imageAlt: "Rome travel package with Colosseum",
              onProductClick: () => console.log('Rome package clicked')
            },
            {
              id: "london",
              brand: "United Kingdom",
              name: "London Explorer",
              price: "€999",
              rating: 4,
              reviewCount: "3.1k",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34Qgyh3s7JYDSgc82AIVt5yiftd/uploaded-1763394270304-mi90tpcn.jpg",
              imageAlt: "London travel package with Big Ben",
              onProductClick: () => console.log('London package clicked')
            },
            {
              id: "barcelona",
              brand: "Spain",
              name: "Barcelona Adventure",
              price: "€899",
              rating: 5,
              reviewCount: "1.2k",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34Qgyh3s7JYDSgc82AIVt5yiftd/uploaded-1763394271451-bsfpt3hw.jpg",
              imageAlt: "Barcelona travel package with Sagrada Familia",
              onProductClick: () => console.log('Barcelona package clicked')
            },
            {
              id: "amsterdam",
              brand: "Netherlands",
              name: "Amsterdam Discovery",
              price: "€799",
              rating: 4,
              reviewCount: "956",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34Qgyh3s7JYDSgc82AIVt5yiftd/uploaded-1763394272633-djwppe9e.jpg",
              imageAlt: "Amsterdam travel package with canals",
              onProductClick: () => console.log('Amsterdam package clicked')
            }
          ]}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardOne
          title="What Our Travelers Say"
          description="Real experiences from customers who trusted us with their European adventures"
          tag="Reviews"
          tagIcon={Star}
          textboxLayout="default"
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          testimonials={[
            {
              id: "1",
              name: "Sarah Johnson",
              role: "Travel Blogger",
              company: "Wanderlust Chronicles",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34Qgyh3s7JYDSgc82AIVt5yiftd/uploaded-1763394274190-dn1gfkyt.jpg",
              imageAlt: "Sarah Johnson travel blogger",
              testimonial: "Euro Trip Tickets made our European adventure absolutely unforgettable. The attention to detail and personalized service exceeded all expectations."
            },
            {
              id: "2",
              name: "Michael Chen",
              role: "Marketing Director",
              company: "Tech Solutions Ltd",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34Qgyh3s7JYDSgc82AIVt5yiftd/uploaded-1763394275263-3llz2ov6.jpg",
              imageAlt: "Michael Chen satisfied customer",
              testimonial: "Professional service and incredible value. The rental car was perfect and the hotels were exactly as promised. Highly recommend for business travelers."
            },
            {
              id: "3",
              name: "Emma Rodriguez",
              role: "Photographer",
              company: "Creative Studios",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34Qgyh3s7JYDSgc82AIVt5yiftd/uploaded-1763394276673-c0g0r22b.jpg",
              imageAlt: "Emma Rodriguez happy traveler",
              testimonial: "The photography opportunities were endless thanks to the carefully selected locations. Every destination was picture-perfect and Instagram-worthy."
            },
            {
              id: "4",
              name: "David Thompson",
              role: "Business Owner",
              company: "Thompson Enterprises",
              rating: 4,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34Qgyh3s7JYDSgc82AIVt5yiftd/uploaded-1763394278104-29h9z2fi.jpg",
              imageAlt: "David Thompson family vacation",
              testimonial: "Great family vacation package. The kids loved every moment and we felt safe and well taken care of throughout our European journey."
            }
          ]}
        />
      </div>

      <div id="social-proof" data-section="social-proof">
        <SocialProofOne
          title="Trusted by Leading Travel Partners"
          description="We work with Europe's most respected travel and hospitality brands"
          tag="Partners"
          tagIcon={Award}
          textboxLayout="default"
          logos={[
            "/placeholders/placeholder1.webp",
            "/placeholders/placeholder1.webp",
            "/placeholders/placeholder1.webp",
            "/placeholders/placeholder1.webp",
            "/placeholders/placeholder1.webp",
            "/placeholders/placeholder1.webp",
            "/placeholders/placeholder1.webp"
          ]}
          speed={35}
          showCard={true}
        />
      </div>

      <div id="blog" data-section="blog">
        <BlogCardOne
          title="Travel Insights & Tips"
          description="Expert advice and insider knowledge for your European adventures"
          tag="Blog"
          tagIcon={BookOpen}
          textboxLayout="default"
          animationType="slide-up"
          blogs={[
            {
              id: "1",
              category: "Travel Tips",
              title: "Essential Packing Guide for Europe",
              excerpt: "Everything you need to pack for a perfect European vacation, from weather considerations to cultural requirements",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34Qgyh3s7JYDSgc82AIVt5yiftd/uploaded-1763394279983-ra16628a.jpg",
              imageAlt: "European travel packing guide",
              authorName: "Lisa Parker",
              authorAvatar: "/placeholders/placeholder1.webp",
              date: "15 Jan 2025",
              onBlogClick: () => console.log('Packing guide clicked')
            },
            {
              id: "2",
              category: "Destinations",
              title: "Hidden Gems of Eastern Europe",
              excerpt: "Discover lesser-known but breathtaking destinations in Eastern Europe that offer incredible value and authentic experiences",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34Qgyh3s7JYDSgc82AIVt5yiftd/uploaded-1763394281416-jpvr4lyv.jpg",
              imageAlt: "Hidden Eastern European destinations",
              authorName: "Marco Rossi",
              authorAvatar: "/placeholders/placeholder1.webp",
              date: "12 Jan 2025",
              onBlogClick: () => console.log('Hidden gems clicked')
            },
            {
              id: "3",
              category: "Budget Travel",
              title: "Europe on a Budget: Smart Money Tips",
              excerpt: "Practical strategies for experiencing Europe without breaking the bank, including free attractions and local secrets",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34Qgyh3s7JYDSgc82AIVt5yiftd/uploaded-1763394282731-9106h9zh.jpg",
              imageAlt: "Budget travel in Europe tips",
              authorName: "Anna Schmidt",
              authorAvatar: "/placeholders/placeholder1.webp",
              date: "8 Jan 2025",
              onBlogClick: () => console.log('Budget tips clicked')
            }
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplitForm
          title="Plan Your European Adventure"
          description="Get in touch with our travel experts to create your perfect European itinerary with hotels, car rentals, and unique experiences."
          inputs={[
            { name: "name", type: "text", placeholder: "Your Name", required: true },
            { name: "email", type: "email", placeholder: "Email Address", required: true },
            { name: "phone", type: "tel", placeholder: "Phone Number", required: false },
            { name: "destination", type: "text", placeholder: "Preferred Destinations", required: true }
          ]}
          textarea={{
            name: "message",
            placeholder: "Tell us about your travel preferences, dates, and any special requirements...",
            rows: 5,
            required: true
          }}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34Qgyh3s7JYDSgc82AIVt5yiftd/uploaded-1763394284341-btt1bysa.jpg"
          imageAlt="European travel consultation"
          mediaPosition="right"
          buttonText="Send Inquiry"
          onSubmit={(data) => console.log('Contact form submitted:', data)}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterSocial
          logoText="Euro Trip Tickets"
          copyrightText="© 2025 Euro Trip Tickets. All rights reserved."
          columns={[
            {
              title: "Destinations",
              items: [
                { label: "Paris", href: "paris" },
                { label: "Rome", href: "rome" },
                { label: "London", href: "london" },
                { label: "Barcelona", href: "barcelona" }
              ]
            },
            {
              title: "Services",
              items: [
                { label: "Hotels", href: "hotels" },
                { label: "Car Rental", href: "car-rental" },
                { label: "Flights", href: "flights" },
                { label: "Tours", href: "tours" }
              ]
            },
            {
              title: "Support",
              items: [
                { label: "Contact Us", href: "contact" },
                { label: "FAQ", href: "faq" },
                { label: "Travel Insurance", href: "insurance" },
                { label: "Customer Service", href: "support" }
              ]
            },
            {
              title: "Company",
              items: [
                { label: "About Us", href: "about" },
                { label: "Blog", href: "blog" },
                { label: "Careers", href: "careers" },
                { label: "Press", href: "press" }
              ]
            }
          ]}
          socialLinks={[
            { icon: Facebook, href: "https://facebook.com/eurotriptickets", ariaLabel: "Facebook" },
            { icon: Instagram, href: "https://instagram.com/eurotriptickets", ariaLabel: "Instagram" },
            { icon: Twitter, href: "https://twitter.com/eurotriptickets", ariaLabel: "Twitter" },
            { icon: Youtube, href: "https://youtube.com/eurotriptickets", ariaLabel: "YouTube" }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}