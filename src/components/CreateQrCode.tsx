import { useState } from 'react'
import { Download, QrCode } from 'lucide-react'
import { createQrCode } from '../lib/services/qrCode'
import { getMetadata } from '../lib/microlink'
import DownloadBtn from './DownloadBtn'

const ICON_SLUGS = [
  'wifi',
  'location',
  'phone',
  'email',
  'link',
  'file',
  'calendar',
  'whatsapp',
  'instagram',
  'facebook',
  'x',
  'shopify',
  'spotify',
] as const

type QrShape = 'square' | 'rounded'

export default function CreateQrCode() {
  const [destinationUrl, setDestinationUrl] = useState('')
  const [title, setTitle] = useState('')
  const [tags, setTags] = useState('')
  const [qrShape, setQrShape] = useState<QrShape>('rounded')
  const [qrColor, setQrColor] = useState('#0f172a')
  const [qrBackgroundColor, setQrBackgroundColor] = useState('#ffffff')
  const [qrIcon, setQrIcon] = useState<string | undefined>()
  const [error, setError] = useState<string | null>(null)
  const [qrCodeUrl, setQrCodeUrl] = useState<string | null>()
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    if (!destinationUrl.trim()) {
      setError('Destination URL is required')
      return
    }
    setSubmitting(true)
    try {
      // Fetch destionation url metadata
      const metadata = await getMetadata(destinationUrl)
      const fallbackTitle = title || metadata?.title || "Untitled"
      setTitle(fallbackTitle)
      const constructedTags: string[] = tags ? tags.replace(/\s/g, "").split(",") : []
      
      const {data, error} = createQrCode(
        fallbackTitle,
        constructedTags,
        {url: destinationUrl, shape: qrShape, fg: qrColor, bg: qrBackgroundColor, logoIcon: qrIcon})

      if (error) throw new Error(typeof error === 'object' && error !== null && 'message' in error ? String(error.message) : 'Failed to generate QR Code!')
      if (!data) throw new Error("Failed to generate QR Code!")

      setQrCodeUrl(data?.qrCodeUrl)
      console.log(data)
    } catch (error) {
      if (error instanceof Error) {
        setError(error.message)
      }
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      autoComplete='off'
      className="space-y-5 max-w-6xl bg-white rounded-3xl p-10 px-36 shadow-sm"
    >
      <h2 className='text-2xl font-bold'>Create QR Code</h2>

      {qrCodeUrl && (
        <div className="flex justify-center">
          <div className='relative bg-gray-200 p-3 rounded-xl'>
            <img src={qrCodeUrl} width={250} height={250} alt='ulr QR Code' />
            <div className='absolute top-2 -right-12'>
              <DownloadBtn
              fileName={title}
              imageUrl={qrCodeUrl}
              className="bg-gray-300 inline-flex items-center justify-center p-2 rounded-full"
              >
                <Download />
              </DownloadBtn>
            </div>
          </div>
        </div>
      )}
      <div className="space-y-1.5">
        <label className="block text-xs font-medium text-gray-500 mb-1 uppercase tracking-wider">
          Destination URL
        </label>
        <input
          type="url"
          placeholder="https://example.com/page"
          value={destinationUrl}
          onChange={(e) => setDestinationUrl(e.target.value)}
          className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
        />
      </div>

      <div className="space-y-1.5">
        <label className="block text-xs font-medium text-gray-500 mb-1 uppercase tracking-wider">
          Title (optional)
        </label>
        <input
          type="text"
          placeholder="My QR code"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
        />
      </div>

      <div className="space-y-1.5">
        <label className="block text-xs font-medium text-gray-500 mb-1 uppercase tracking-wider">
          Tags (optional, comma-separated)
        </label>
        <input
          type="text"
          placeholder="marketing, event"
          value={tags}
          onChange={(e) => setTags(e.target.value)}
          className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
        />
      </div>

      <div className="space-y-1.5">
        <label className="block text-xs font-medium text-gray-500 mb-1 uppercase tracking-wider">
          QR Shape
        </label>
        <div
          role="radiogroup"
          aria-label="QR shape"
          className="inline-flex items-center gap-1 border border-gray-300 rounded-lg bg-gray-50"
        >
          {(['square', 'rounded'] as const).map((shape) => (
            <button
              key={shape}
              type="button"
              role="radio"
              aria-checked={qrShape === shape}
              onClick={() => setQrShape(shape)}
              className={`px-3 py-2 text-xs font-medium rounded-md transition-all ${
                qrShape === shape
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {shape}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-1.5">
        <div className="flex items-center gap-3">
          <label className="text-xs font-medium text-gray-500 uppercase tracking-wider shrink-0">
            QR color
          </label>
          <input
            type="color"
            value={qrColor}
            onChange={(e) => setQrColor(e.target.value)}
            className="w-10 h-9 rounded-lg border-none cursor-pointer bg-transparent"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <div className="flex items-center gap-3">
          <label className="text-xs font-medium text-gray-500 uppercase tracking-wider shrink-0">
            Background color
          </label>
          <input
            type="color"
            value={qrBackgroundColor}
            onChange={(e) => setQrBackgroundColor(e.target.value)}
            className="w-10 h-9 rounded-lg border-none cursor-pointer bg-transparent"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="block text-xs font-medium text-gray-500 mb-1 uppercase tracking-wider">
          Icon (optional)
        </label>
        <div
          className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2"
        >
          {ICON_SLUGS.map((slug) => {
            const isActive = qrIcon === slug
            return (
              <button
                key={slug}
                type="button"
                onClick={() => setQrIcon(isActive ? undefined : slug)}
                className={`flex flex-col items-center justify-center gap-1 p-2 rounded-lg border transition-all text-xs font-medium ${
                  isActive
                    ? 'bg-indigo-50 border-indigo-200 text-indigo-700 ring-1 ring-indigo-500'
                    : 'text-gray-600 border-gray-300 hover:bg-gray-50 hover:border-indigo-200'
                }`}
              >
                <span className="text-[10px] uppercase tracking-tighter leading-none">
                  {slug}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {error && (
        <p className="text-sm text-red-600 bg-red-50 px-3 py-2 rounded-lg border border-red-100">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 disabled:opacity-60 disabled:cursor-not-allowed transition-colors shadow-sm"
      >
        {submitting ? (
          <QrCode className="w-4 h-4 animate-spin" />
        ) : (
          <>
            <QrCode className="w-4 h-4" />
            Generate QR code
          </>
        )}
      </button>
    </form>
  )
}
