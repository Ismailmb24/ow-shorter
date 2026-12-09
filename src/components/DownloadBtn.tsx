import { useEffect, useState } from "react";

export default function DownloadBtn(
    {imageUrl, fileName, children, className}: 
    {imageUrl: string, fileName: string, children: React.ReactNode, className: string}
) {
    const [objUrl, setObjUrl] = useState("")

    useEffect(() => {
        console.log("file name: ", fileName)
        console.log("image url: ", imageUrl)
        fetch(imageUrl)
            .then(res => res.blob())
            .then(blob => setObjUrl(URL.createObjectURL(blob)))
    }, [imageUrl, fileName])

    return (
        <a download={`${fileName.replace(/\s/g, "-")}.png`} href={objUrl} className={className}>
            {children}
        </a>
    )
}