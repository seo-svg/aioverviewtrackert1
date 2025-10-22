import { useState, useEffect } from 'react'
import Header from './components/Header'
import InputForm from './components/InputForm'
import ResultsTable from './components/ResultsTable'
import Footer from './components/Footer'

function App() {
  const [results, setResults] = useState([])
  const [apiKey, setApiKey] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)

  // Load results from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('aeo-tracker-results')
    if (saved) {
      try {
        setResults(JSON.parse(saved))
      } catch (e) {
        console.error('Error loading saved results:', e)
      }
    }
  }, [])

  // Save results to localStorage whenever they change
  useEffect(() => {
    if (results.length > 0) {
      localStorage.setItem('aeo-tracker-results', JSON.stringify(results))
    }
  }, [results])

  const handleAddResult = (newResult) => {
    setResults(prev => [newResult, ...prev])
  }

  const handleClearResults = () => {
    if (window.confirm('Are you sure you want to clear all results?')) {
      setResults([])
      localStorage.removeItem('aeo-tracker-results')
    }
  }

  const handleExportCSV = () => {
    if (results.length === 0) {
      alert('No results to export')
      return
    }

    const headers = ['Keyword', 'Location', 'Engine', 'AEO Detected', 'Competitors Mentioned', 'Timestamp']
    const rows = results.map(r => [
      r.keyword,
      r.location || 'N/A',
      r.engine,
      r.aeoDetected ? 'Yes' : 'No',
      r.competitors || 'N/A',
      r.timestamp
    ])

    const csv = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n')

    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `aeo-tracker-export-${Date.now()}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleExportJSON = () => {
    if (results.length === 0) {
      alert('No results to export')
      return
    }

    const json = JSON.stringify(results, null, 2)
    const blob = new Blob([json], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `aeo-tracker-export-${Date.now()}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="min-h-screen bg-ce-navy">
      <Header />

      <main className="container mx-auto px-4 py-8 max-w-7xl">
        <InputForm
          onAddResult={handleAddResult}
          apiKey={apiKey}
          setApiKey={setApiKey}
          isProcessing={isProcessing}
          setIsProcessing={setIsProcessing}
        />

        <div className="mt-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold text-ce-green">
              Results ({results.length})
            </h2>
            <div className="flex gap-3">
              <button
                onClick={handleExportCSV}
                className="btn-secondary text-sm"
                disabled={results.length === 0}
              >
                Export CSV
              </button>
              <button
                onClick={handleExportJSON}
                className="btn-secondary text-sm"
                disabled={results.length === 0}
              >
                Export JSON
              </button>
              <button
                onClick={handleClearResults}
                className="bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-lg transition-all text-sm"
                disabled={results.length === 0}
              >
                Clear All
              </button>
            </div>
          </div>

          <ResultsTable results={results} />
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default App
