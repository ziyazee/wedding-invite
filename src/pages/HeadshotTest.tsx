import { useEffect, useRef, useState, type ChangeEvent } from 'react'
import { supabase } from '../lib/supabase'

// Edit this prompt here; it is sent with each request, so no function deploy is needed.
const HEADSHOT_PROMPT = `Edit the uploaded selfie into a realistic, shoulders-up headshot for a company team page. Keep me recognizably myself. Preserve my face shape, natural asymmetry, skin tone and texture, and hairline. Regardless of the expression in the selfie, give me a calm, confident, professional look: eyes open and alert with a relaxed brow, and lips closed or with a subtle natural smile. Keep any glasses, facial hair, freckles, or moles visible in the reference.

Use soft window light from camera left, with a gentle shadow on the other cheek. Dress me in a tailored dark business suit with a crisp white collared shirt and a subtle, understated tie, for a polished office look. Use a warm gray studio background. Have me face the camera straight on, looking directly into the lens, with my head level, centered and shoulders squared to the camera. Frame me at eye level in a square crop, with my full head visible and a little space above my hair. Keep my eyes sharp and the finish natural, with minimal retouching.`

const MAX_UPLOAD_SIZE = 10 * 1024 * 1024
const MAX_EDGE = 1536
const ACCEPTED_TYPES = ['image/png', 'image/webp', 'image/jpeg']

function resizeToJpegBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file)
    const img = new Image()
    img.onload = () => {
      URL.revokeObjectURL(url)
      const scale = Math.min(1, MAX_EDGE / Math.max(img.naturalWidth, img.naturalHeight))
      const canvas = document.createElement('canvas')
      canvas.width = Math.round(img.naturalWidth * scale)
      canvas.height = Math.round(img.naturalHeight * scale)
      const ctx = canvas.getContext('2d')
      if (!ctx) { reject(new Error('Could not process the image.')); return }
      ctx.fillStyle = '#ffffff'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
      resolve(canvas.toDataURL('image/jpeg', 0.95).split(',')[1] ?? '')
    }
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('Could not load the image.')) }
    img.src = url
  })
}

export default function HeadshotTest() {
  const fileRef = useRef<HTMLInputElement>(null)
  const [file, setFile] = useState<File | null>(null)
  const [preview, setPreview] = useState('')
  const [result, setResult] = useState('')
  const [error, setError] = useState('')
  const [generating, setGenerating] = useState(false)

  useEffect(() => {
    document.title = 'Headshot test'
  }, [])

  useEffect(() => {
    if (!file) return
    const url = URL.createObjectURL(file)
    setPreview(url)
    return () => URL.revokeObjectURL(url)
  }, [file])

  const handleFile = (event: ChangeEvent<HTMLInputElement>) => {
    const selected = event.target.files?.[0]
    if (!selected) return
    if (selected.size > MAX_UPLOAD_SIZE) { setError('File must be under 10 MB.'); return }
    if (!ACCEPTED_TYPES.includes(selected.type)) { setError('Choose a PNG, WebP or JPEG image.'); return }
    setError('')
    setResult('')
    setFile(selected)
  }

  const handleClear = () => {
    setFile(null)
    setPreview('')
    setResult('')
    setError('')
    if (fileRef.current) fileRef.current.value = ''
  }

  const handleGenerate = async () => {
    if (!file || !supabase) return
    setGenerating(true)
    setError('')
    setResult('')
    try {
      const image = await resizeToJpegBase64(file)
      const { data, error: invokeError } = await supabase.functions.invoke('generate-headshot', {
        body: { image, mimeType: 'image/jpeg', prompt: HEADSHOT_PROMPT },
      })
      if (invokeError || !data?.image) {
        let message = data?.error ?? invokeError?.message ?? 'Could not generate the headshot.'
        if (invokeError && 'context' in invokeError && invokeError.context instanceof Response) {
          try {
            const details = await invokeError.context.clone().json()
            message = details?.error ?? details?.message ?? message
          } catch {
            // Keep the function error message when the response is not JSON.
          }
        }
        setError(message === 'Unauthorised.' ? 'Please log in first, then try again.' : message)
        return
      }
      setResult(`data:image/png;base64,${data.image}`)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not generate the headshot.')
    } finally {
      setGenerating(false)
    }
  }

  const frame = { display: 'grid', placeItems: 'center', aspectRatio: '1 / 1', overflow: 'hidden', border: '2px dashed #b9ad9c', borderRadius: 12, background: '#fff', padding: 0, color: 'inherit', font: 'inherit' } as const

  return (
    <main style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: 24, background: '#faf7f2', color: '#2b2622', fontFamily: 'system-ui, sans-serif' }}>
      <section style={{ width: '100%', maxWidth: 900, display: 'grid', gap: 16 }}>
        <h1 style={{ margin: 0, fontSize: 24 }}>Headshot test</h1>
        <input ref={fileRef} type="file" accept={ACCEPTED_TYPES.join(',')} onChange={handleFile} hidden />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
          <button type="button" onClick={() => fileRef.current?.click()} disabled={generating} style={{ ...frame, cursor: 'pointer' }}>
            {preview
              ? <img src={preview} alt="Uploaded selfie" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
              : <span style={{ textAlign: 'center' }}>Click to select a selfie<br /><small>PNG, WebP or JPEG — max 10 MB</small></span>}
          </button>
          <div style={{ ...frame, borderStyle: 'solid' }} aria-live="polite">
            {result
              ? <img src={result} alt="Generated headshot" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
              : <span style={{ textAlign: 'center', color: '#7a7066' }}>{generating ? 'Creating your headshot… this can take a minute.' : 'Your headshot will appear here'}</span>}
          </div>
        </div>
        {error && <p role="alert" style={{ margin: 0, color: '#b3261e' }}>{error}</p>}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
          <button type="button" disabled={!file || generating} onClick={() => void handleGenerate()}>{generating ? 'Generating…' : 'Generate headshot'}</button>
          {result && <a href={result} download="headshot.png"><button type="button">Download</button></a>}
          {file && <button type="button" disabled={generating} onClick={handleClear}>Remove</button>}
        </div>
      </section>
    </main>
  )
}
