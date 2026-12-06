import { useState } from 'react'
import { QrCode } from 'lucide-react'

export default function CreateQrCode() {
  const [destinationUrl, setDestinationUrl] = useState('')
  const [title, setTitle] = useState('')
  const [tags, setTags] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    if (!destinationUrl.trim()) {
      setError('Destination URL is required')
      return
    }
    setSubmitting(true)
    console.log('CreateQrCode submit:', {
      destinationUrl,
      title,
      tags,
    })
    setSubmitting(false)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 max-w-6xl bg-white rounded-3xl p-10 px-36 shadow-sm">
      <h2 className='text-2xl font-bold'>Create QR Code</h2>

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

      {error && (
        <p className="text-sm text-red-600 bg-red-50 px-3 py-2 rounded-lg border border-red-100">{error}</p>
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
