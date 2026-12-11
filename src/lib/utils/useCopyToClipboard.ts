import { useState, useCallback } from 'react'

export function useCopyToClipboard(text: string, duration = 3000) {
	const [isCopied, setIsCopied] = useState(false)

	const onCopy = useCallback(async () => {
		try {
			await navigator.clipboard.writeText(text)
			setIsCopied(true)
			setTimeout(() => {
				setIsCopied(false)
			}, duration)
		} catch (error) {
			console.error(error)
		}
	}, [text, duration])

	return { isCopied, onCopy }
}
