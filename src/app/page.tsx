"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureCardTwelve from '@/components/sections/feature/FeatureCardTwelve';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import HeroCarouselLogo from '@/components/sections/hero/heroCarouselLogo/HeroCarouselLogo';
import MediaAbout from '@/components/sections/about/MediaAbout';
import MetricCardOne from '@/components/sections/metrics/MetricCardOne';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import TestimonialCardTwelve from '@/components/sections/testimonial/TestimonialCardTwelve';
import { CheckCircle, Clock, Wrench } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="directional-hover"
        defaultTextAnimation="reveal-blur"
        borderRadius="rounded"
        contentWidth="small"
        sizing="mediumLargeSizeLargeTitles"
        background="noise"
        cardStyle="inset"
        primaryButtonStyle="radial-glow"
        secondaryButtonStyle="glass"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Home",
          id: "#hero",
        },
        {
          name: "About",
          id: "#about",
        },
        {
          name: "Services",
          id: "#services",
        },
        {
          name: "Testimonials",
          id: "#testimonials",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="Skill Full Plumbing"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroCarouselLogo
      logoText="Skill Full Plumbing & Backflow"
      description="Expert plumbing solutions and backflow prevention services for residential and commercial clients."
      buttons={[
        {
          text: "Schedule Service",
          href: "#contact",
        },
      ]}
      slides={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/automatic-electronic-switch-control-water-pump-pressure-controller_627829-7491.jpg",
          imageAlt: "Professional plumbing services",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/white-kitchen-sink-faucet_58702-1832.jpg",
          imageAlt: "Modern plumbing fixtures",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/plumbing-professional-doing-his-job_23-2150721550.jpg",
          imageAlt: "Backflow expert inspection",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/technologist-with-grey-tablet-his-hands-make-set-up-production-line-while-standing-department-dairy-factory_645730-706.jpg",
          imageAlt: "Certified plumbing repair",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-man-working-as-plumber_23-2150746294.jpg",
          imageAlt: "Residential plumbing maintenance",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-different-types-tools_23-2148428245.jpg",
          imageAlt: "Expert water pressure repair",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <MediaAbout
      useInvertedBackground={false}
      title="Unrivaled Plumbing Expertise"
      description="With years of experience, we restore your home's water health with straightforward, effective, and efficient plumbing services."
      imageSrc="http://img.b2bpic.net/free-photo/plumbing-professional-doing-his-job_23-2150721524.jpg"
      imageAlt="Our lead plumbing technician"
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardTwelve
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          id: "f1",
          label: "Pressure",
          title: "Water Pressure Repair",
          items: [
            "Steady flow restoration",
            "Fixture optimization",
            "System balancing",
          ],
        },
        {
          id: "f2",
          label: "Backflow",
          title: "Backflow Prevention",
          items: [
            "Certified testing",
            "System inspection",
            "Compliance assurance",
          ],
        },
        {
          id: "f3",
          label: "Drainage",
          title: "Clog Removal",
          items: [
            "Efficient drainage",
            "Blockage clearing",
            "Preventative maintenance",
          ],
        },
      ]}
      title="Comprehensive Solutions"
      description="We address the most challenging plumbing issues with precision."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="bento-grid"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "100%",
          title: "Client Satisfaction",
          description: "Dedicated to perfection.",
          icon: CheckCircle,
        },
        {
          id: "m2",
          value: "24h",
          title: "Service Turnaround",
          description: "We value your time.",
          icon: Clock,
        },
        {
          id: "m3",
          value: "500+",
          title: "Systems Fixed",
          description: "Proven plumbing solutions.",
          icon: Wrench,
        },
      ]}
      title="Trusted Excellence"
      description="Results that speak for themselves."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwelve
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Noah Barnes",
          imageSrc: "http://img.b2bpic.net/free-photo/girl-sitting-table-holding-mobile-phone-indoors_171337-17097.jpg",
        },
        {
          id: "2",
          name: "Gabriel Hunt",
          imageSrc: "http://img.b2bpic.net/free-photo/person-drinking-healthy-matcha-tea_52683-109318.jpg",
        },
        {
          id: "3",
          name: "Camden Lowe",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-confident-businesswoman-smiling_23-2148452708.jpg",
        },
        {
          id: "4",
          name: "Anonymous Client",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-adult-son-his-mature-father-holding-hands-while-greeting-each-other-kitchen_637285-10296.jpg",
        },
        {
          id: "5",
          name: "Valued Customer",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-business-professional-enjoying-office-morning_1262-17034.jpg",
        },
      ]}
      cardTitle="What our customers say"
      cardTag="Reviews"
      cardAnimation="slide-up"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "q1",
          title: "How quickly can you fix a clog?",
          content: "We prioritize efficiency and usually resolve clogs the same day.",
        },
        {
          id: "q2",
          title: "What is backflow testing?",
          content: "Backflow prevention testing ensures contaminated water doesn't flow back into your clean water supply.",
        },
        {
          id: "q3",
          title: "Do you handle low water pressure?",
          content: "Yes, we specialize in restoring consistent, steady water pressure to your home fixtures.",
        },
      ]}
      title="Frequently Asked Questions"
      description="Common inquiries about our plumbing services."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "canvas-reveal",
      }}
      tag="Contact"
      title="Schedule a Service"
      description="Reach out today to restore your plumbing system."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterMedia
      imageSrc="http://img.b2bpic.net/free-photo/builder-man-wearing-construction-uniform-standing-with-arms-crossed-with-confident-smile-isolated-orange-wall_141793-14478.jpg"
      logoText="Skill Full Plumbing"
      columns={[
        {
          title: "Company",
          items: [
            {
              label: "About",
              href: "#about",
            },
            {
              label: "Services",
              href: "#services",
            },
          ],
        },
        {
          title: "Support",
          items: [
            {
              label: "FAQ",
              href: "#faq",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
      ]}
      copyrightText="© 2025 Skill Full Plumbing & Backflow. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
