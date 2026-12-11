import { load, save } from "../repository"
import { generateId } from "../utils/generateId"

type GenerateQrCodeOptions = {
    url: string
    size?: number
    shape?: "square" | "rounded"
    logoIcon?: string
    bg?: string
    fg?: string
    style?: string
}

export type QrCode =  {
    id: string,
    title: string,
    logo?: string,
    tags: string[],
    icon?: string,
    qrCodeUrl: string,
    destination: string,
    createdAt: string,
}

// Load QR Codes from local storage
export const loadQrCodes = (): QrCode[] => {
    return load("qrCodes") as QrCode[] || [];
}

// Save QR Codes to local storage
export const addQrCode = (qrCode: QrCode) => {
    try {
        // Load QR Codes first, then add the new QR Code
        const qrCodes = loadQrCodes();
        qrCodes.push(qrCode);

        // Save the updated QR Codes array back to local storage
        save("qrCodes", qrCodes);
    } catch (error) {
        console.error("Failed to save QR Code to local storage: ", error);
        throw new Error("Failed to save QR +Code to local storage: ", {
            cause: error,
        })
    }
}

export const generateQrCode = ({
    url,
    size = 512,
    shape = "square",
    logoIcon,
    bg,
    fg,
    style,
}: GenerateQrCodeOptions) => {
    const qrUrl = new URL("https://api.qrdx.dev/v1/qr")
    qrUrl.searchParams.append("data", url)
    qrUrl.searchParams.append("format", "png")
    qrUrl.searchParams.append("size", String(size))
    qrUrl.searchParams.append("eye", shape)
    qrUrl.searchParams.append("body", shape === "rounded" ? "liquid" : shape)
    if (logoIcon) qrUrl.searchParams.append("logoIcon", logoIcon)
    if (bg) qrUrl.searchParams.append("bg", bg)
    if (fg) qrUrl.searchParams.append("fg", fg)
    if (style) qrUrl.searchParams.append("style", style)

    return qrUrl.toString()
}

export const createQrCode = (
    title: string,
    tags: string[],
    qrData: GenerateQrCodeOptions,
    logo?: string,
): {data: QrCode | null, error: unknown | null} => {
    try {
        const qrCodeUrl = generateQrCode({...qrData})

        const data = {
            id: generateId("qrcode"),
            qrCodeUrl,
            title,
            logo,
            tags,
            destination: qrData.url,
            createdAt: new Date().toISOString(),
        }

        // Store QR Code
        addQrCode(data)

        return {data, error: null}
    } catch (error) {
        return {data: null, error}
    }
}

// Remove a QR code from localStorage
export const removeQrCode = (id: string) => {
    try {
        const qrCodes = loadQrCodes();
        const filtered = qrCodes.filter((qr) => qr.id !== id);
        save("qrCodes", filtered);

        return { data: null, error: null };
    } catch (error) {
        console.error("Failed to remove QR code from localStorage: ", error);
        return { data: null, error };
    }
};
