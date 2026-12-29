import { ArrowRight, ArrowUpRight } from "lucide-react"
import Link from "next/link"
import { ResponsiveImage } from "@/components/common/ResponsiveImage"
import { Reveal } from "@/components/common/Reveal"
import { SectionHeading } from "@/components/common/SectionHeading"
import { FeaturedEvents } from "@/components/home/FeaturedEvents"
import { HeroSection } from "@/components/home/HeroSection"
import { InstagramSection } from "@/components/home/InstagramSection"
import { ServicesOverview } from "@/components/home/ServicesOverview"
import { TestimonialCarousel } from "@/components/home/TestimonialCarousel"
import { EVENTS } from "@/data/events"

export const metadata = {
  title: "Personalised Wedding Planning in Pune",
  description:
    "Yashraj Events creates personalised, stress-free weddings in Pune and destinations across Maharashtra.",
}

export default function HomePage() {
  return (
    <>
      <HeroSection />

      <section className="section intro-section" id="our-approach">
        <div className="container intro-grid">
          <Reveal className="intro-photo-wrap">
            <ResponsiveImage
              src={EVENTS[4].cover.src}
              alt={EVENTS[4].cover.alt}
              style={{ objectPosition: EVENTS[4].cover.position }}
            />
            <span className="photo-caption">Tradition, thoughtfully reimagined</span>
          </Reveal>
          <Reveal className="intro-copy" delay={0.1}>
            <p className="eyebrow">Yashraj Events · Pune</p>
            <h2>
              More than events.
              <br />
              <em>We create experiences.</em>
            </h2>
            <p className="intro-copy__lead">
              Based in Pune, Yashraj Events specialises in designing and executing personalised, stress-free weddings.
            </p>
            <p>
              We bring together creative concepts, meticulous planning, vendor management and seamless coordination to
              create unforgettable celebrations. From Pune to destinations across Maharashtra, we have managed weddings
              and events with care and success.
            </p>
            <Link className="text-link" href="/about">
              Get to know us <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="stats-strip" aria-label="Yashraj Events at a glance">
        <div className="container stats-strip__inner">
          <div>
            <strong>Pune</strong>
            <small>Our home base</small>
          </div>
          <div>
            <strong>15+</strong>
            <small>Years of experience</small>
          </div>
          <div>
            <strong>100+</strong>
            <small>Events planned</small>
          </div>
          <p>Personalised weddings, thoughtfully brought to life.</p>
        </div>
      </section>

      <ServicesOverview />
      <FeaturedEvents />

      <section className="section testimonials-section">
        <div className="container testimonials-grid">
          <Reveal>
            <SectionHeading
              eyebrow="Client notes"
              title="Words that mean everything."
              description="The best measure of our work is how a celebration feels to the people at its heart."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <TestimonialCarousel />
          </Reveal>
        </div>
      </section>

      <InstagramSection />

      <section className="final-cta">
        <div className="final-cta__image" aria-hidden="true">
          <ResponsiveImage src={EVENTS[2].cover.src} alt="" />
        </div>
        <div className="final-cta__overlay" />
        <div className="container final-cta__content">
          <p className="eyebrow">Your story starts here</p>
          <h2>
            Let&apos;s make your next
            <br />
            <em>celebration extraordinary.</em>
          </h2>
          <p>Tell us your vision. We&apos;ll take care of the details.</p>
          <Link className="button button--light" href="/contact">
            Start planning your event <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <Link className="final-cta__secondary" href="/our-events">
            Explore the portfolio <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  )
}
