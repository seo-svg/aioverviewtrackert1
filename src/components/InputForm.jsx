import { useState } from 'react'
import { checkAEOVisibility } from '../utils/fetchAEO'
import { captureScreenshot } from '../utils/captureScreenshot'
import { summarizeAEO } from '../utils/summarizeAEO'

export default function InputForm({ onAddResult, apiKey, setApiKey, isProcessing, setIsProcessing }) {
  const [keywords, setKeywords] = useState('')
  const [location, setLocation] = useState('')
  const [engine, setEngine] = useState('Google')
  const [progress, setProgress] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!keywords.trim()) {
      alert('Please enter at least one keyword')
      return
    }

    setIsProcessing(true)
    setProgress('Starting AEO checks...')

    // Split keywords by comma or newline
    const keywordList = keywords
      .split(/[,\n]/)
      .map(k => k.trim())
      .filter(k => k.length > 0)

    for (let i = 0; i < keywordList.length; i++) {
      const keyword = keywordList[i]
      setProgress(`Processing ${i + 1}/${keywordList.length}: ${keyword}`)

      try {
        // Check AEO visibility
        const { detected, content, url } = await checkAEOVisibility(keyword, location, engine)

        // Optionally summarize competitors if AEO detected and API key provided
        let competitors = 'N/A'
        if (detected && content && apiKey) {
          setProgress(`Summarizing competitors for: ${keyword}`)
          competitors = await summarizeAEO(content, apiKey)
        }

        // Create result object
        const result = {
          keyword,
          location,
          engine,
          aeoDetected: detected,
          competitors,
          timestamp: new Date().toISOString(),
          screenshot: null,
          url
        }

        onAddResult(result)
      } catch (error) {
        console.error(`Error processing ${keyword}:`, error)
        onAddResult({
          keyword,
          location,
          engine,
          aeoDetected: false,
          competitors: `Error: ${error.message}`,
          timestamp: new Date().toISOString(),
          screenshot: null
        })
      }

      // Small delay between requests to avoid rate limiting
      if (i < keywordList.length - 1) {
        await new Promise(resolve => setTimeout(resolve, 1000))
      }
    }

    setProgress('Complete!')
    setIsProcessing(false)
    setTimeout(() => setProgress(''), 2000)
  }

  const handleScreenshot = async () => {
    try {
      setProgress('Capturing screenshot...')
      const dataUrl = await captureScreenshot(document.querySelector('main'))
      console.log('Screenshot captured:', dataUrl.substring(0, 100))
      setProgress('Screenshot captured! Check console for data URL')
      setTimeout(() => setProgress(''), 3000)
    } catch (error) {
      console.error('Screenshot error:', error)
      setProgress('Screenshot failed')
      setTimeout(() => setProgress(''), 3000)
    }
  }

  return (
    <div className="card">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Keywords Input */}
          <div>
            <label className="label">
              Keywords (comma or line-separated)
            </label>
            <textarea
              value={keywords}
              onChange={(e) => setKeywords(e.target.value)}
              placeholder="plumbing services, emergency plumber, drain cleaning"
              className="input-field h-32 resize-none"
              disabled={isProcessing}
            />
          </div>

          {/* Location Input */}
          <div>
            <label className="label">
              Location (Optional)
            </label>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="New York, NY or 10001"
              className="input-field"
              disabled={isProcessing}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Engine Selector */}
          <div>
            <label className="label">
              Search Engine
            </label>
            <select
              value={engine}
              onChange={(e) => setEngine(e.target.value)}
              className="input-field"
              disabled={isProcessing}
            >
              <option value="Google">Google</option>
              <option value="Bing">Bing</option>
            </select>
          </div>

          {/* API Key Input */}
          <div>
            <label className="label">
              Claude/OpenAI API Key (Optional)
            </label>
            <input
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="sk-ant-... or sk-..."
              className="input-field"
              disabled={isProcessing}
            />
            <p className="text-xs text-gray-400 mt-1">
              Required for competitor summarization
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-4">
          <button
            type="submit"
            className="btn-primary flex-1 md:flex-none"
            disabled={isProcessing}
          >
            {isProcessing ? 'Processing...' : 'Check AEO Visibility'}
          </button>

          <button
            type="button"
            onClick={handleScreenshot}
            className="btn-secondary flex-1 md:flex-none"
            disabled={isProcessing}
          >
            Screenshot SERP
          </button>
        </div>

        {/* Progress Indicator */}
        {progress && (
          <div className="mt-4 p-4 bg-ce-navy rounded-lg border border-ce-green/50">
            <p className="text-ce-green font-medium text-center animate-pulse">
              {progress}
            </p>
          </div>
        )}
      </form>

      {/* Info Box */}
      <div className="mt-6 p-4 bg-ce-navy rounded-lg border border-gray-700">
        <h3 className="text-ce-gold font-semibold mb-2">How It Works:</h3>
        <ul className="text-sm text-gray-300 space-y-1 list-disc list-inside">
          <li>Enter keywords to check for AI Overview presence</li>
          <li>Optionally add location for geo-specific results</li>
          <li>Add API key to enable competitor mention summarization</li>
          <li>Results are saved locally in your browser</li>
          <li>Export data as CSV or JSON anytime</li>
        </ul>
      </div>
    </div>
  )
}
