import { notFound } from "next/navigation"
import { EnquiryPageView } from "@/components/forms/EnquiryPageView"
import { SERVICES } from "@/data/services"

export const dynamicParams = false

export function generateStaticParams() {
  return SERVICES.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const service = SERVICES.find((item) => item.slug === slug)
  if (!service) return {}
  return {
    title: `Enquire about ${service.title}`,
    description: `Enquire with Yashraj Events about ${service.title}.`,
  }
}

export default async function ServiceEnquiryPage({ params }) {
  const { slug } = await params
  const service = SERVICES.find((item) => item.slug === slug)
  if (!service) notFound()
  return <EnquiryPageView kind="service" slug={slug} item={service} />
}
