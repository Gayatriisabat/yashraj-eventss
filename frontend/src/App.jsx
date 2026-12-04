"use client"

import { usePathname } from "next/navigation"
import { SiteLayout } from "./components/common/SiteLayout"
import { AboutPage } from "./site-pages/AboutPage"
import { ContactPage } from "./site-pages/ContactPage"
import { EventDetailsPage } from "./site-pages/EventDetailsPage"
import { EventEnquiryPage } from "./site-pages/EventEnquiryPage"
import { HomePage } from "./site-pages/HomePage"
import { NotFoundPage } from "./site-pages/NotFoundPage"
import { PortfolioPage } from "./site-pages/PortfolioPage"
import { ServicesPage } from "./site-pages/ServicesPage"

export default function App() {
  const pathname = usePathname() || "/"

  const renderPage = () => {
    if (pathname === "/") return <HomePage />
    if (pathname === "/about") return <AboutPage />
    if (pathname === "/services") return <ServicesPage />
    if (pathname === "/our-events") return <PortfolioPage />
    if (pathname === "/contact") return <ContactPage />
    const eventMatch = pathname.match(/^\/events\/([^/]+)$/)
    if (eventMatch) return <EventDetailsPage slug={eventMatch[1]} />
    const enquireMatch = pathname.match(/^\/enquire\/([^/]+)\/([^/]+)$/)
    if (enquireMatch) return <EventEnquiryPage kind={enquireMatch[1]} slug={enquireMatch[2]} />
    return <NotFoundPage />
  }

  return <SiteLayout>{renderPage()}</SiteLayout>
}
