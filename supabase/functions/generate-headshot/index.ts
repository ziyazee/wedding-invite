const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Content-Type': 'application/json',
}

const OPENAI_TIMEOUT_MS = 140_000
const MAX_PROMPT_LENGTH = 4000

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type' } })
  }
  console.log(`generate-headshot: ${req.method} received (content-length ${req.headers.get('content-length') ?? 'unknown'})`)

  const openaiKey = Deno.env.get('OPENAI_KEY')
  if (!openaiKey) {
    return new Response(JSON.stringify({ error: 'OpenAI API key is not configured.' }), { status: 500, headers: CORS })
  }

  let body: { image?: string; mimeType?: string; prompt?: string }
  try {
    body = await req.json()
    console.log('generate-headshot: body parsed')
  } catch {
    return new Response(JSON.stringify({ error: 'Invalid request body.' }), { status: 400, headers: CORS })
  }

  if (!body || typeof body !== 'object') {
    return new Response(JSON.stringify({ error: 'Invalid request body.' }), { status: 400, headers: CORS })
  }

  const mimeType = body.mimeType ?? 'image/jpeg'
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(mimeType)) {
    return new Response(JSON.stringify({ error: 'Choose a JPG, PNG, or WebP photo.' }), { status: 400, headers: CORS })
  }

  if (typeof body.image !== 'string' || !body.image.length) {
    return new Response(JSON.stringify({ error: 'Missing photo.' }), { status: 400, headers: CORS })
  }

  const prompt = typeof body.prompt === 'string' ? body.prompt.trim() : ''
  if (!prompt || prompt.length > MAX_PROMPT_LENGTH) {
    return new Response(JSON.stringify({ error: 'Missing or too long prompt.' }), { status: 400, headers: CORS })
  }

  const limitBytes = 5 * 1024 * 1024
  const padding = body.image.endsWith('==') ? 2 : body.image.endsWith('=') ? 1 : 0
  if (body.image.length / 4 * 3 - padding > limitBytes) {
    return new Response(JSON.stringify({ error: 'Choose a photo under 5 MB.' }), { status: 413, headers: CORS })
  }

  if (body.image.length % 4 !== 0 || !/^[A-Za-z0-9+/]+={0,2}$/.test(body.image)) {
    return new Response(JSON.stringify({ error: 'Invalid photo data.' }), { status: 400, headers: CORS })
  }

  // Must stay below the platform wall-clock limit so a slow generation still returns JSON.
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), OPENAI_TIMEOUT_MS)
  const startedAt = Date.now()

  try {
    const dataUrl = `data:${mimeType};base64,${body.image}`

    console.log('generate-headshot: OpenAI request started')
    const res = await fetch('https://api.openai.com/v1/images/edits', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${openaiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-image-2.6-sunburst',
        images: [{ image_url: dataUrl }],
        prompt,
        size: '1024x1024',
        quality: 'high',
        output_format: 'png',
      }),
      signal: controller.signal,
    })

    const result = await res.json()
    console.log(`generate-headshot: OpenAI responded ${res.status} after ${Date.now() - startedAt}ms`)

    if (!res.ok) {
      const msg = result?.error?.message ?? 'Image generation failed.'
      return new Response(JSON.stringify({ error: msg }), { status: res.status, headers: CORS })
    }

    const b64 = result?.data?.[0]?.b64_json
    if (!b64) {
      return new Response(JSON.stringify({ error: 'No image returned from generation.' }), { status: 502, headers: CORS })
    }

    return new Response(JSON.stringify({ image: b64 }), { headers: CORS })
  } catch (err) {
    if (controller.signal.aborted) {
      console.error(`generate-headshot: OpenAI timed out after ${Date.now() - startedAt}ms`)
      return new Response(JSON.stringify({ error: 'Generation took too long, please try again.' }), { status: 504, headers: CORS })
    }
    console.error('generate-headshot: failed', err)
    return new Response(
      JSON.stringify({ error: err instanceof Error ? err.message : 'Failed to generate headshot.' }),
      { status: 500, headers: CORS },
    )
  } finally {
    clearTimeout(timeout)
  }
})
