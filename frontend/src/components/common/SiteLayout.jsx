"use client"

import { useEffect, useState } from "react"
import { usePathname } from "next/navigation"
import { SiteFooter } from "./SiteFooter"
import { SiteHeader } from "./SiteHeader"
import { WhatsAppFloat } from "./WhatsAppFloat"

function ScrollToTop() {
  const pathname = usePathname()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}

export function SiteLayout({ children }) {
  const [enquiryOpen, setEnquiryOpen] = useState(false)

  return (
    <>
      <ScrollToTop />
      <SiteHeader onOpenEnquiry={() => setEnquiryOpen(true)} />
      <main id="main-content">{children}</main>
      <SiteFooter />
      <WhatsAppFloat isOpen={enquiryOpen} onOpenChange={setEnquiryOpen} />
    </>
  )
}
