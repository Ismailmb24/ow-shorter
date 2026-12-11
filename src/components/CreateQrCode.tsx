import { useState } from 'react'
import { Download, QrCode } from 'lucide-react'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { createQrCode } from '../lib/services/qrCode'
import { getMetadata } from '../lib/microlink'
import { qrCodeSchema, type QrCodeFormData } from '../lib/schemas/qrCode'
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

export default function CreateQrCode() {
  const [error, setError] = useState<string | null>(null)
  const [qrCodeUrl, setQrCodeUrl] = useState<string | null>()

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(qrCodeSchema),
    defaultValues: {
      destinationUrl: '',
      title: '',
      tags: '',
      qrShape: 'rounded',
      qrColor: '#0f172a',
      qrBackgroundColor: '#ffffff',
      qrIcon: null,
    },
  })

  const onSubmit = async (data: QrCodeFormData) => {
    setError(null)
    try {
      const metadata = await getMetadata(data.destinationUrl)
      const fallbackTitle = data.title || metadata?.title || 'Untitled'
      const constructedTags: string[] = data.tags
        ? data.tags.replace(/\s/g, '').split(',')
        : []

      const { data: qrData, error: qrError } = createQrCode(
        fallbackTitle,
        constructedTags,
        {
          url: data.destinationUrl,
          shape: data.qrShape,
          fg: data.qrColor,
          bg: data.qrBackgroundColor,
          logoIcon: data.qrIcon ?? undefined,
        }
      )

      if (qrError) {
        throw new Error(
          typeof qrError === 'object' && qrError !== null && 'message' in qrError
            ? String(qrError.message)
            : 'Failed to generate QR Code!'
        )
      }
      if (!qrData) throw new Error('Failed to generate QR Code!')

      setQrCodeUrl(qrData.qrCodeUrl)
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
      <h2 className='text-2xl font-bold'>Create QR Code</h2>

      {qrCodeUrl && (
        <div className="flex justify-center">
          <div className='relative bg-gray-200 p-3 rounded-xl'>
            <img src={qrCodeUrl} width={250} height={250} alt='ulr QR Code' />
            <div className='absolute top-2 -right-12'>
              <DownloadBtn
                fileName={qrCodeUrl}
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
          {...register('destinationUrl')}
          type="url"
          placeholder="https://example.com/page"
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

      <div className="space-y-1.5">
        <label className="block text-xs font-medium text-gray-500 mb-1 uppercase tracking-wider">
          Title (optional)
        </label>
        <input
          {...register('title')}
          type="text"
          placeholder="My QR code"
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
          placeholder="marketing, event"
          className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
        />
      </div>

      <div className="space-y-1.5">
        <label className="block text-xs font-medium text-gray-500 mb-1 uppercase tracking-wider">
          QR Shape
        </label>
        <Controller
          name="qrShape"
          control={control}
          render={({ field }) => (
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
                  aria-checked={field.value === shape}
                  onClick={() => field.onChange(shape)}
                  className={`px-3 py-2 text-xs font-medium rounded-md transition-all ${
                    field.value === shape
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  {shape}
                </button>
              ))}
            </div>
          )}
        />
      </div>

      <div className="space-y-1.5">
        <div className="flex items-center gap-3">
          <label className="text-xs font-medium text-gray-500 uppercase tracking-wider shrink-0">
            QR color
          </label>
          <input
            {...register('qrColor')}
            type="color"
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
            {...register('qrBackgroundColor')}
            type="color"
            className="w-10 h-9 rounded-lg border-none cursor-pointer bg-transparent"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="block text-xs font-medium text-gray-500 mb-1 uppercase tracking-wider">
          Icon (optional)
        </label>
        <Controller
          name="qrIcon"
          control={control}
          render={({ field }) => (
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
              {ICON_SLUGS.map((slug) => {
                const isActive = field.value === slug
                return (
                  <button
                    key={slug}
                    type="button"
                    onClick={() =>
                      field.onChange(isActive ? null : slug)
                    }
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
          )}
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
        className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 disabled:opacity-60 disabled:cursor-not-allowed transition-colors shadow-sm"
      >
        {isSubmitting ? (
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
