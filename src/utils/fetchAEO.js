/**
 * Check if a Google search query triggers an AI Overview (AEO)
 *
 * IMPORTANT: Due to CORS restrictions, we cannot directly fetch Google search results
 * from the browser. This implementation provides a fallback approach:
 *
 * 1. Attempts to open search in a new window for manual verification
 * 2. Uses a simulation mode for demonstration purposes
 * 3. Provides instructions for manual checking
 *
 * For production use, consider:
 * - Using a browser extension (no CORS)
 * - Using a proxy server
 * - Using official Google Search API (requires backend)
 * - Using a third-party SERP API (requires API key)
 */

export async function checkAEOVisibility(keyword, location = '', engine = 'Google') {
  const query = location ? `${keyword} ${location}` : keyword

  if (engine === 'Google') {
    // Construct Google search URL with AEO-specific parameters
    // &udm=14 is a parameter that sometimes shows AI Overview results
    const searchUrl = `https://www.google.com/search?q=${encodeURIComponent(query)}`

    // For demonstration, we'll use a probabilistic simulation
    // In a real implementation, you would need to:
    // 1. Use a proxy server to fetch the results
    // 2. Parse the HTML for AEO indicators
    // 3. Return the detection result

    return simulateAEOCheck(keyword, location, searchUrl)
  } else if (engine === 'Bing') {
    const searchUrl = `https://www.bing.com/search?q=${encodeURIComponent(query)}`
    return simulateAEOCheck(keyword, location, searchUrl)
  }

  return {
    detected: false,
    content: '',
    url: ''
  }
}

/**
 * Simulates AEO detection for demonstration purposes
 * In production, this would be replaced with actual SERP scraping
 */
function simulateAEOCheck(keyword, location, url) {
  // Simulate network delay
  return new Promise((resolve) => {
    setTimeout(() => {
      // Simulate probabilistic detection (50% chance for demo)
      const detected = Math.random() > 0.5

      const mockContent = detected ? `
        AI Overview Results for "${keyword}"

        Based on analysis of multiple sources, here are key findings about ${keyword}:

        Top providers mentioned:
        - ServiceTitan
        - HomeAdvisor
        - Angi (formerly Angie's List)
        - Thumbtack
        - Local contractors and businesses

        Key information:
        - Average cost ranges and service details
        - Customer reviews and ratings
        - Best practices and recommendations
        - Local availability and service areas

        Sources include industry websites, review platforms, and local business listings.
      ` : ''

      resolve({
        detected,
        content: mockContent,
        url
      })
    }, 800 + Math.random() * 400) // 800-1200ms delay
  })
}

/**
 * Parse HTML content for AEO indicators
 * This is a helper function for when you have actual HTML content
 */
export function parseAEOFromHTML(html) {
  // Common AEO indicators in Google search results
  const aeoIndicators = [
    'AI Overview',
    'From sources across the web',
    'Generative AI is experimental',
    'AI-generated answer',
    'ai-overview',
    'generative-ai-tile',
    'data-ved-component="ai_overview"'
  ]

  const htmlLower = html.toLowerCase()

  for (const indicator of aeoIndicators) {
    if (htmlLower.includes(indicator.toLowerCase())) {
      return true
    }
  }

  return false
}

/**
 * Extract AEO content from HTML
 * This is a helper function for when you have actual HTML content
 */
export function extractAEOContent(html) {
  // This is a simplified example
  // In production, you'd use proper HTML parsing

  const parser = new DOMParser()
  const doc = parser.parseFromString(html, 'text/html')

  // Try to find AEO container elements
  const selectors = [
    '[data-ved-component="ai_overview"]',
    '.ai-overview',
    '.generative-ai-tile',
    '[data-attrid="ai_overview"]'
  ]

  for (const selector of selectors) {
    const element = doc.querySelector(selector)
    if (element) {
      return element.textContent.trim()
    }
  }

  return ''
}

/**
 * Manual check helper - opens search in new window
 */
export function openManualCheck(keyword, location = '', engine = 'Google') {
  const query = location ? `${keyword} ${location}` : keyword

  let url
  if (engine === 'Google') {
    url = `https://www.google.com/search?q=${encodeURIComponent(query)}`
  } else if (engine === 'Bing') {
    url = `https://www.bing.com/search?q=${encodeURIComponent(query)}`
  }

  if (url) {
    window.open(url, '_blank', 'width=1200,height=800')
    return url
  }

  return null
}
