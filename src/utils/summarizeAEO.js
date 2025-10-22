/**
 * Summarize AEO content using Claude or OpenAI API
 * @param {string} content - The AEO content to summarize
 * @param {string} apiKey - Claude or OpenAI API key
 * @returns {Promise<string>} - Summary of competitors mentioned
 */
export async function summarizeAEO(content, apiKey) {
  if (!content || !apiKey) {
    return 'N/A'
  }

  // Detect which API to use based on key prefix
  if (apiKey.startsWith('sk-ant-')) {
    return summarizeWithClaude(content, apiKey)
  } else if (apiKey.startsWith('sk-')) {
    return summarizeWithOpenAI(content, apiKey)
  } else {
    throw new Error('Invalid API key format')
  }
}

/**
 * Summarize using Claude API
 */
async function summarizeWithClaude(content, apiKey) {
  const prompt = `Analyze this Google AI Overview snippet and list ONLY the business names, website names, or competitor brands that are explicitly mentioned as sources. Be concise and use comma-separated format.

AI Overview Content:
${content}

List the businesses/websites mentioned:`

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-3-haiku-20240307',
        max_tokens: 300,
        messages: [
          {
            role: 'user',
            content: prompt
          }
        ]
      })
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.error?.message || 'Claude API request failed')
    }

    const data = await response.json()
    return data.content[0].text.trim()
  } catch (error) {
    console.error('Claude API error:', error)
    return `Error: ${error.message}`
  }
}

/**
 * Summarize using OpenAI API
 */
async function summarizeWithOpenAI(content, apiKey) {
  const prompt = `Analyze this Google AI Overview snippet and list ONLY the business names, website names, or competitor brands that are explicitly mentioned as sources. Be concise and use comma-separated format.

AI Overview Content:
${content}

List the businesses/websites mentioned:`

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: 'You are a helpful assistant that extracts business names and competitor mentions from search results.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: 300,
        temperature: 0.3
      })
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.error?.message || 'OpenAI API request failed')
    }

    const data = await response.json()
    return data.choices[0].message.content.trim()
  } catch (error) {
    console.error('OpenAI API error:', error)
    return `Error: ${error.message}`
  }
}
