import { useState } from 'react'
import { useNavigate } from 'react-router'
import { Link, Search, Plus } from 'lucide-react'
import { loadLinks, type Link as LinkType } from '../lib/services/links'
import LinkCard from '../components/LinkCard'

export default function Links() {
	const [links, setLinks] = useState<LinkType[]>(() => loadLinks())
	const [search, setSearch] = useState('')
	const navigate = useNavigate()

	const filtered = links.filter((link) => {
		const term = search.toLowerCase()
		return (
			link.title?.toLowerCase().includes(term) ||
			link.destination.toLowerCase().includes(term) ||
			link.shortUrl.toLowerCase().includes(term) ||
			link.tags.some((tag) => tag.toLowerCase().includes(term))
		)
	})

	const handleCreateNew = () => {
		navigate('/?type=short')
	}

	return (
		<div className="space-y-6 max-w-6xl mx-auto">
			<div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
				<div className="flex w-full items-center gap-2 justify-between">
					<h2 className="text-2xl font-black">Links</h2>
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
					placeholder="Search title, destination, short link, tags..."
					value={search}
					onChange={(e) => setSearch(e.target.value)}
					className="w-full px-3 py-2.5 pl-9 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
				/>
			</div>
			{filtered.length === 0 ? (
				<div className="flex flex-col items-center justify-center py-16 text-center bg-white rounded-3xl border border-gray-200 shadow-sm">
					{links.length === 0 ? (
						<>
							<Link className="w-12 h-12 text-gray-300 mb-3" />
							<h3 className="text-lg font-medium text-gray-900">No links yet</h3>
							<p className="text-gray-500">Create your first short link to see it here.</p>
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
					{filtered.map((link) => (
						<LinkCard
							key={link.id}
							link={link}
							setLinks={setLinks}
						/>
					))}
				</div>
			)}
		</div>
	)
}
