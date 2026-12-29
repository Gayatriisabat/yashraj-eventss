import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export const metadata = {
  title: "Page not found",
  description: "The page you are looking for could not be found.",
}

export default function NotFound() {
  return (
    <section className="not-found container">
      <p className="eyebrow">404 · Page not found</p>
      <h1>
        This page took
        <br />
        <em>a different turn.</em>
      </h1>
      <Link className="button button--dark" href="/">
        <ArrowLeft size={16} aria-hidden="true" />
        Return home
      </Link>
    </section>
  )
}
