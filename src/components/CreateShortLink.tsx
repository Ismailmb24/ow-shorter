import { useState } from 'react'
import { Link2, Link, Copy, Check, Download } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { createShortLink } from '../lib/services/links'
import { createQrCode } from '../lib/services/qrCode'
import { getMetadata } from '../lib/microlink'
import { shortLinkSchema, type ShortLinkFormData } from '../lib/schemas/shortLink'
import DownloadBtn from './DownloadBtn'

type SuccessData = {
	shortUrl: string,
	qr_code?: string
}

const DOMAIN = 'lix.li'

export default function CreateShortLink() {
  const [error, setError] = useState<string | null>(null)
  const [successData, setSuccessData] = useState<SuccessData>()
  const [shortUrlCopied, setUrlCopied] = useState<boolean>(false)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(shortLinkSchema),
    defaultValues: {
      destinationUrl: '',
      title: '',
      tags: '',
      includeQr: false,
    },
  })

  const handleCopyShorUrl = async () => {
    try {
      await navigator.clipboard.writeText(successData?.shortUrl || '')
      setUrlCopied(true)

      setTimeout(() => {
        setUrlCopied(false)
      }, 3000)
    } catch (err) {
      console.error(err)
    }
  }

  const onSubmit = async (data: ShortLinkFormData) => {
    setError(null)

    try {
      // Fetch destination url metadata
      const metadata = await getMetadata(data.destinationUrl)
      const fallbackTitle = data.title || metadata?.title || 'Untitled'
      const constructedTags: string[] = data.tags
        ? data.tags.replace(/\s/g, '').split(',')
        : []

      // Create short link and store it
      const { data: linkData, error: linkError } = await createShortLink(
        data.destinationUrl,
        fallbackTitle,
        metadata?.logo,
        constructedTags
      )

      if (linkError) {
        throw new Error(
          typeof linkError === 'object' && linkError !== null && 'message' in linkError
            ? String(linkError.message)
            : 'Failed to create short link'
        )
      }
      if (!linkData) throw new Error('Something went wrong!')

      setSuccessData({ shortUrl: linkData.shortUrl })

      // Create Qr Code if includeQr is selected
      if (data.includeQr) {
        const { data: qrData, error: qrError } = createQrCode(
          fallbackTitle,
          constructedTags,
          { url: data.destinationUrl },
          metadata?.logo
        )
        if (qrError) {
          throw new Error(
            typeof qrError === 'object' && qrError !== null && 'message' in qrError
              ? String(qrError.message)
              : 'Failed to create QR Code'
          )
        }
        setSuccessData((current) =>
          current ? { ...current, qr_code: qrData?.qrCodeUrl } : current
        )
      }

      console.log(linkData)
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message)
      }
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      autoComplete='off'
      className="space-y-5 max-w-6xl bg-white rounded-3xl p-10 px-36 shadow-sm"
    >
      <h2 className='text-2xl font-bold'>Create Short Link</h2>

	  {successData && (
      <div className='flex gap-10 items-stretch justify-between'>
        <div className="flex-1 space-y-2 border border-green-500 bg-green-300 p-3 rounded-xl">
          <h2 className="text-lg">🎉 Link Created Successfully</h2>
          <p className="inline-flex items-center gap-2 font-semibold">
            {successData.shortUrl}
            <span
            className='cursor-pointer'
            onClick={handleCopyShorUrl}>{
              shortUrlCopied
              ? (<Check size={16} />)
              : (<Copy size={16} />)
            }</span>
          </p>
        </div>
        {successData.qr_code && (
          <div className='relative bg-gray-200 p-3 rounded-xl'>
            <img src={successData.qr_code} width={150} height={150} alt='ulr QR Code' />
            <div className='absolute top-2 -right-12'>
              <DownloadBtn
              fileName={successData.shortUrl}
              imageUrl={successData.qr_code}
              className="bg-gray-300 inline-flex items-center justify-center p-2 rounded-full"
              >
                <Download />
              </DownloadBtn>
            </div>
          </div>
        )}
      </div>
	  )}

      <div className="flex-1">
        <label className="block text-xs font-medium text-gray-500 mb-1.5 uppercase tracking-wider">
          Destination URL
        </label>
        <input
          {...register('destinationUrl')}
          type="url"
          placeholder="https://example.com/some-long-path"
          className={`w-full px-3 py-2.5 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none ${
            errors.destinationUrl ? 'border-red-500' : 'border-gray-300'
          }`}
        />
        {errors.destinationUrl && (
          <p className="text-sm text-red-600">
            {errors.destinationUrl.message}
          </p>
        )}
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

      <div className="space-y-1.5">
        <div className="flex items-center gap-3 px-2">
          <input
            {...register('includeQr')}
            type="checkbox"
            id="include-qr"
            className="w-4 h-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
          />
          <label
            htmlFor="include-qr"
            className="text-sm text-gray-700 cursor-select-none"
          >
            Include QR code
          </label>
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="block text-xs font-medium text-gray-500 mb-1 uppercase tracking-wider">
          Title (optional)
        </label>
        <input
          {...register('title')}
          type="text"
          placeholder="My short link"
          className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
        />
      </div>

      <div className="space-y-1.5">
        <label className="block text-xs font-medium text-gray-500 mb-1 uppercase tracking-wider">
          Tags (optional, comma-separated)
        </label>
        <input
          {...register('tags')}
          type="text"
          placeholder="marketing, campaign"
          className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
        />
      </div>

      {error && (
        <p className="text-sm text-red-600 bg-red-50 px-3 py-2 rounded-lg border border-red-100">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 disabled:opacity-60 disabled:cursor-not-allowed transition-colors shadow-sm"
      >
        {isSubmitting ? (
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
