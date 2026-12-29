import { PortfolioGrid } from "./_components/PortfolioGrid"

export const metadata = {
  title: "Our Events & Portfolio",
  description: "Explore weddings, corporate events and celebrations by Yashraj Events.",
}

export default function OurEventsPage() {
  return (
    <>
      <section className="portfolio-intro">
        <div className="container portfolio-intro__grid">
          <div>
            <p className="eyebrow">A portfolio of feeling</p>
            <h1>
              Events with <em>their own point of view.</em>
            </h1>
          </div>
          <p>
            From flower-filled ceremonies to joyful, colour-filled gatherings, every collection begins with a different
            idea—and a shared attention to detail.
          </p>
        </div>
      </section>
      <PortfolioGrid />
    </>
  )
}
