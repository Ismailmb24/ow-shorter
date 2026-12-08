import { useSearchParams } from 'react-router'
import CreateShortLink from '../components/CreateShortLink'
import CreateQrCode from '../components/CreateQrCode'
import { Link, QrCode } from 'lucide-react'
import { useEffect } from 'react'
import { loadLinks } from '../lib/services/links'
import { loadQrCodes } from '../lib/services/qrCode'

const TOGGLE_ITEMS = [
  { value: 'short', label: 'Short Link', icon: <Link size={20} /> },
  { value: 'qr', label: 'Generate QR Code', icon: <QrCode size={20} /> },
] as const

export default function Home() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [type, setType] = useSearchParamsState(
    searchParams,
    setSearchParams,
    'type',
    'short'
  )

  useEffect(() => {
    const links = loadLinks()
    const qrCodes = loadQrCodes()

    console.log("Links: ", links)
    console.log("QR Codes: ", qrCodes)
  })

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div className="flex items-center justify-center pb-4">
        <div className="relative inline-flex items-center border border-gray-300 rounded-full bg-white shadow-sm">
          <div className={`absolute inset-y-0 rounded-full w-1/2 z-0 transition-transform duration-300 bg-indigo-600 shadow-sm ${
            type == "short" ? "translate-x-0" : "translate-x-full"
          }`}></div>
          
          {TOGGLE_ITEMS.map((item) => {
            const isActive = type === item.value
            return (
              <button
                key={item.value}
                type="button"
                onClick={() => setType(item.value)}
                className={`inline-flex items-center gap-2 justify-center px-4 py-5 text-md font-medium z-10 rounded-full w-52 transition-colors ${
                  isActive
                    ? 'text-white'
                    : 'text-gray-600'
                }`}
              >
                {item.icon}
                {item.label}
              </button>
            )
          })}
        </div>
      </div>

      {type === 'short' ? <CreateShortLink /> : <CreateQrCode />}
    </div>
  )
}

function useSearchParamsState(
  searchParams: URLSearchParams,
  setSearchParams: (next: URLSearchParams) => void,
  key: string,
  defaultValue: string
): [string, (value: string) => void] {
  const value = searchParams.get(key) ?? defaultValue
  const setValue = (next: string) => {
    const nextParams = new URLSearchParams(searchParams)
    nextParams.set(key, next)
    setSearchParams(nextParams)
  }
  return [value, setValue]
}
