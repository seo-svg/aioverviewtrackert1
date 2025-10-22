export default function Header() {
  return (
    <header className="bg-ce-navy-light border-b-2 border-ce-gold/30 shadow-lg">
      <div className="container mx-auto px-4 py-6 max-w-7xl">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-ce-green mb-2 tracking-tight">
            AI Overview & GEO Presence Tracker
          </h1>
          <p className="text-ce-gold text-lg md:text-xl font-medium">
            Detect AI Overviews & Track Competitor Mentions
          </p>
          <p className="text-gray-400 text-sm mt-2">
            Built for SEO teams at Contracting Empire
          </p>
        </div>
      </div>
    </header>
  )
}
