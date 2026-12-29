import { notFound } from "next/navigation"
import { EnquiryPageView } from "@/components/forms/EnquiryPageView"
import { EVENTS } from "@/data/events"

export const dynamicParams = false

export function generateStaticParams() {
  return EVENTS.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const event = EVENTS.find((item) => item.slug === slug)
  if (!event) return {}
  return {
    title: `Enquire about ${event.title}`,
    description: `Enquire with Yashraj Events about ${event.title}.`,
  }
}

export default async function EventEnquiryPage({ params }) {
  const { slug } = await params
  const event = EVENTS.find((item) => item.slug === slug)
  if (!event) notFound()
  return <EnquiryPageView kind="event" slug={slug} item={event} />
}
