import { useState } from 'react'
import { useNavigate } from 'react-router'
import { QrCode, Search, Plus } from 'lucide-react'
import { loadQrCodes, type QrCode as QrCodeType } from '../lib/services/qrCode'
import QrCodeCard from '../components/QrCodeCard'

export default function QrCodes() {
	const [qrCodes, setQrCodes] = useState<QrCodeType[]>(() => loadQrCodes())
	const [search, setSearch] = useState('')
	const navigate = useNavigate()

	const filtered = qrCodes.filter((qr) => {
		const term = search.toLowerCase()
		return (
			qr.title?.toLowerCase().includes(term) ||
			qr.destination.toLowerCase().includes(term) ||
			qr.tags.some((tag) => tag.toLowerCase().includes(term))
		)
	})

	const handleCreateNew = () => {
		navigate('/?type=qr')
	}

	return (
		<div className="space-y-6 max-w-6xl mx-auto">
			<div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
				<div className="flex w-full items-center gap-2 justify-between">
					<h2 className="text-2xl font-black">QR Codes</h2>
					<button
						onClick={handleCreateNew}
						className="flex items-center gap-2 px-4 py-2.5 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition-colors shadow-sm"
					>
						<Plus className="w-5 h-5" />
						Create new
					</button>
				</div>
			</div>
			<div className="relative flex-1 lg:w-80">
				<Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
				<input
					type="text"
					placeholder="Search title, destination, tags..."
					value={search}
					onChange={(e) => setSearch(e.target.value)}
					className="w-full px-3 py-2.5 pl-9 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
				/>
			</div>
			{filtered.length === 0 ? (
				<div className="flex flex-col items-center justify-center py-16 text-center bg-white rounded-2xl border border-gray-200 shadow-sm">
					{qrCodes.length === 0 ? (
						<>
							<QrCode className="w-12 h-12 text-gray-300 mb-3" />
							<h3 className="text-lg font-medium text-gray-900">No QR codes yet</h3>
							<p className="text-gray-500">Create your first QR code to see it here.</p>
						</>
					) : (
						<>
							<Search className="w-12 h-12 text-gray-300 mb-3" />
							<h3 className="text-lg font-medium text-gray-900">No matches found</h3>
							<p className="text-gray-500">Try adjusting your search.</p>
						</>
					)}
				</div>
			) : (
				<div className="space-y-3">
					{filtered.map((qr) => (
						<QrCodeCard
							key={qr.id}
							qr={qr}
							setQrCodes={setQrCodes}
						/>
					))}
				</div>
			)}
		</div>
	)
}
