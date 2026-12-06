import { useState } from 'react'
import { Link2, Link } from 'lucide-react'
import { createShortLink } from '../lib/services/links'
import { addLink } from '../lib/links'

const DOMAIN = 'lix.li'

export default function CreateShortLink() {
  const [destinationUrl, setDestinationUrl] = useState('')
  const [title, setTitle] = useState('')
  const [tags, setTags] = useState('')
  const [includeQr, setIncludeQr] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  const handleCreateShortLink = async (e: React.FormEvent) => {
    e.preventDefault()

    setError(null)

    if (!destinationUrl.trim()) {
      setError('Destination URL is required')
      return
    }

    setSubmitting(true)

    // Create short link and store it
    try {
      const {data, error} = await createShortLink(destinationUrl);
      if (error) throw Error("failed to create short link!");
      if (!data) throw Error("Something went wrong!")

      const newData = {
        ...data,
        title: title || "Unititled",
        tags: tags ? tags.replace(" ", "").split(",") : [],
      }

      addLink(newData)
    } catch (error) {
      if (error instanceof Error) {
        setError(error.message)
      }
    }

    
    setSubmitting(false)
  }

  return (
    <form onSubmit={handleCreateShortLink} className="space-y-5 max-w-6xl bg-white rounded-3xl p-10 px-36 shadow-sm">
      <h2 className='text-2xl font-bold'>Create Short Link</h2>

      <div className="flex-1">
        <label className="block text-xs font-medium text-gray-500 mb-1.5 uppercase tracking-wider">
          Destination URL
        </label>
        <input
          type="url"
          placeholder="https://example.com/some-long-path"
          value={destinationUrl}
          onChange={(e) => setDestinationUrl(e.target.value)}
          className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
        />
      </div>

      <div className="flex flex-col lg:flex-row gap-3">
        <div className="flex-1">
          <label className="block text-xs font-medium text-gray-500 mb-1.5 uppercase tracking-wider">
            Domain
          </label>
          <div className="flex items-center gap-2 px-3 py-2.5 border border-gray-300 rounded-lg bg-gray-200 text-gray-700 font-mono text-sm">
            {DOMAIN}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3 px-2">
        <input
          type="checkbox"
          id="include-qr"
          checked={includeQr}
          onChange={(e) => setIncludeQr(e.target.checked)}
          className="w-4 h-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
        />
        <label
          htmlFor="include-qr"
          className="text-sm text-gray-700 cursor-select-none"
        >
          Include QR code
        </label>
      </div>

      <div className="space-y-1.5">
        <label className="block text-xs font-medium text-gray-500 mb-1 uppercase tracking-wider">
          Title (optional)
        </label>
        <input
          type="text"
          placeholder="My short link"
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
          placeholder="marketing, campaign"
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
        className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 disabled:opacity-60 disabled:cursor-not-allowed transition-colors shadow-sm"
      >
        {submitting ? (
          <Link2 className="w-4 h-4 animate-spin" />
        ) : (
          <>
            <Link className="w-4 h-4" />
            Create short link
          </>
        )}
      </button>
    </form>
  )
}
