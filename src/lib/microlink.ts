import createClient from "microlink.io"

export const microlink = createClient({
    apiKey: import.meta.env.PUBLIC_MICROLINK_API_KEY
})

export const getMetadata = async (url: string) => {
    try {
        const metadata = await microlink.metadata(url)

        return {
            title: metadata?.title,
            logo: metadata?.logo?.url,
            publisher: metadata?.publisher
        }
    } catch (error) {
        console.error("Error while fetching metadata: ", error);
        return null
    }
}