import { useState } from 'react'
import { Copy, Check, Trash2, Link, CornerDownRight, CalendarDays, Tag } from 'lucide-react'
import { removeLink, type Link as LinkType } from '../lib/services/links'
import { useCopyToClipboard } from '../lib/utils/useCopyToClipboard'

type LinkCardProps = {
	link: LinkType
	setLinks: React.Dispatch<React.SetStateAction<LinkType[]>>
}

export default function LinkCard({
	link,
	setLinks,
}: LinkCardProps) {
	const [isDeleting, setIsDeleting] = useState(false)
	const { isCopied, onCopy } = useCopyToClipboard(link.shortUrl)

	const handleDelete = async () => {
		setIsDeleting(true)
		try {
			await removeLink(link.id)
			setLinks((prev) => prev.filter((l) => l.id !== link.id))
		} catch (error) {
			console.error(error)
		} finally {
			setIsDeleting(false)
		}
	}

	const formatDate = (iso: string) => {
		return new Date(iso).toLocaleString(undefined, {
			year: 'numeric',
			month: 'short',
			day: 'numeric',
			hour: '2-digit',
			minute: '2-digit',
		})
	}

	return (
		<div
			className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4"
		>
			<div className="flex-1 min-w-0 space-y-3">
				<div className="flex items-center gap-4">
					<div className='w-8 h-8 rounded-md bg-gray-200 flex items-center justify-center overflow-hidden'>
						{ link.logo
						? (<img src={link.logo} alt={`${link.title} image`} />) 
						: (<Link size={18} />)
						}
					</div>
					<h3 className="text-lg font-semibold text-gray-900 truncate">
						{link.title || 'Untitled'}
					</h3>
				</div>
				<div className="flex items-center gap-3">
					<a
						href={link.shortUrl}
						target="_blank"
						rel="noopener noreferrer"
						className="text-sm text-indigo-600 font-medium underline hover:text-indigo-700 truncate"
						title={link.shortUrl}
					>
						{link.shortUrl}
					</a>
					<button
						onClick={onCopy}
						className="p-1.5 rounded-md text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 transition-colors"
						title="Copy short link"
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
					<p className="text-sm text-gray-600 truncate">{link.destination}</p>
				</div>
				<div className="flex items-center gap-5">
					<div className="flex items-center gap-1">
						<CalendarDays size={12} />
						<p className="text-xs text-gray-500">
							{formatDate(link.createdAt)}
						</p>
					</div>
					<div className="flex items-center gap-1">
						<Tag size={12} />
						{link.tags.length > 0 && (
							<span className="px-2 py-0.5 text-xs font-medium">
								{link.tags.join(', ')}
							</span>
						)}
					</div>
				</div>
				
			</div>
			<button
				onClick={handleDelete}
				disabled={isDeleting}
				className="p-1.5 rounded-md text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
				title="Delete link"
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
