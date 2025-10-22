import html2canvas from 'html2canvas'

/**
 * Capture a screenshot of the specified element
 * @param {HTMLElement} element - The element to capture
 * @returns {Promise<string>} - Data URL of the screenshot
 */
export async function captureScreenshot(element) {
  if (!element) {
    throw new Error('No element provided for screenshot')
  }

  try {
    const canvas = await html2canvas(element, {
      backgroundColor: '#0f172a', // CE navy background
      scale: 2, // Higher quality
      logging: false,
      useCORS: true,
      allowTaint: true
    })

    return canvas.toDataURL('image/png')
  } catch (error) {
    console.error('Screenshot capture failed:', error)
    throw new Error('Failed to capture screenshot: ' + error.message)
  }
}

/**
 * Capture and download screenshot
 * @param {HTMLElement} element - The element to capture
 * @param {string} filename - Filename for the download
 */
export async function captureAndDownload(element, filename = 'screenshot.png') {
  const dataUrl = await captureScreenshot(element)

  const a = document.createElement('a')
  a.href = dataUrl
  a.download = filename
  a.click()
}

/**
 * Capture screenshot of the current page SERP
 * This would be used after opening a search in an iframe or popup
 */
export async function captureSERPScreenshot() {
  // Since we can't directly screenshot cross-origin iframes,
  // this would need to be implemented with a browser extension
  // or by having the user manually take screenshots

  // For now, we'll capture the current page
  const body = document.body
  return captureScreenshot(body)
}
