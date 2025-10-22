export default function Footer() {
  return (
    <footer className="bg-ce-navy-light border-t-2 border-ce-gold/30 mt-16">
      <div className="container mx-auto px-4 py-6 max-w-7xl">
        <div className="text-center">
          <p className="text-gray-400 text-sm">
            Built by{' '}
            <span className="text-ce-gold font-semibold">Contracting Empire</span>
            {' '}·{' '}
            Powered by{' '}
            <span className="text-ce-green font-semibold">CE AI</span>
            {' '}·{' '}
            Designed by{' '}
            <span className="text-ce-gold font-semibold">Stefan & Cousin Ozy</span>
          </p>
          <p className="text-gray-500 text-xs mt-2">
            All data stored locally in your browser. No data is sent to external servers.
          </p>
        </div>
      </div>
    </footer>
  )
}
