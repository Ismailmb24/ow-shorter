import { useState, useCallback } from 'react'
import { Copy, Check, Trash2, Link, CornerDownRight, CalendarDays, Tag, Download } from 'lucide-react'
import DownloadBtn from './DownloadBtn'

type QrCodeEntry = {
    id: string
    title: string
    logo?: string
    tags: string[]
    icon?: string
    qrCodeUrl: string
    destination: string
    createdAt: string
}

type QrCodeCardProps = {
    qr: QrCodeEntry
    isDeleting: boolean
    onDelete: () => void
}

export default function QrCodeCard({
    qr,
    isDeleting,
    onDelete,
}: QrCodeCardProps) {
    const [isCopied, setIsCopied] = useState(false)

    const handleCopy = useCallback(async () => {
        try {
            await navigator.clipboard.writeText(qr.destination)
            setIsCopied(true)
            setTimeout(() => {
                setIsCopied(false)
            }, 3000)
        } catch (error) {
            console.error(error)
        }
    }, [qr.destination])

    const formatDate = (iso: string) => {
        return new Date(iso).toLocaleString(undefined, {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        })
    }

    console.log("QR Code URL: ", qr.qrCodeUrl)

    return (
        <div
            className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4"
        >
            <div className="w-full sm:w-64 shrink-0">
                <img
                    src={qr.qrCodeUrl}
                    alt={`QR Code for ${qr.title || qr.destination}`}
                    className="w-full h-full rounded-xl object-cover bg-gray-100"
                />
            </div>
            <div className="flex-1 min-w-0 space-y-3">
                <div className="flex items-center gap-4">
                    <div className='w-8 h-8 rounded-md bg-gray-200 flex items-center justify-center overflow-hidden'>
                        <Link size={18} />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 truncate">
                        {qr.title || 'Untitled'}
                    </h3>
                </div>
                <div className="flex items-center gap-3">
                    <a
                        href={qr.destination}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-indigo-600 font-medium underline hover:text-indigo-700 truncate"
                        title={qr.destination}
                    >
                        {qr.destination}
                    </a>
                    <button
                        onClick={handleCopy}
                        className="p-1.5 rounded-md text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 transition-colors"
                        title="Copy destination"
                    >
                        {isCopied ? (
                            <Check className="w-4 h-4 text-green-600" />
                        ) : (
                            <Copy className="w-4 h-4" />
                        )}
                    </button>
                </div>
                <div className="flex items-center gap-2">
                    <CornerDownRight size={16} />
                    <p className="text-sm text-gray-600 truncate">{qr.destination}</p>
                </div>
                <div className="flex items-center gap-5">
                    <div className="flex items-center gap-1">
                        <CalendarDays size={12} />
                        <p className="text-xs text-gray-500">
                            {formatDate(qr.createdAt)}
                        </p>
                    </div>
                    <div className="flex items-center gap-1">
                        <Tag size={12} />
                        {qr.tags.length > 0 && (
                            <span className="px-2 py-0.5 text-xs font-medium">
                                {qr.tags.join(', ')}
                            </span>
                        )}
                    </div>
                </div>

            </div>
            <DownloadBtn
                imageUrl={qr.qrCodeUrl}
                fileName={qr.title || 'qr-code'}
                className="p-1.5 rounded-md text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 transition-colors"
            >
                <Download className="w-4 h-4" />
            </DownloadBtn>
            <button
                onClick={onDelete}
                disabled={isDeleting}
                className="p-1.5 rounded-md text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                title="Delete QR code"
            >
                {isDeleting ? (
                    <Link className="w-4 h-4 animate-spin text-gray-400" />
                ) : (
                    <Trash2 className="w-4 h-4" />
                )}
            </button>
        </div>
    )
}
