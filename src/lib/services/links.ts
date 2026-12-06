import { generateId } from "./generateId";

export type LinkRes = {
    id: string,
    prodId: string,
    shortUrl: string,
    destination: string,
    createdAt: string,
    expiredAt: string | null,
}

export async function createShortLink(url: string, alias?: string): Promise<{
    data: LinkRes | null,
    error: unknown | null
}> {
    const reqHeaders = new Headers();
    reqHeaders.append("Content-Type", "Application/json")
    reqHeaders.append("X-Api-Key", import.meta.env.PUBLIC_LIX)

    try {
        const response = await fetch("https://lix.li/api/1.0/links", {
            method: "POST",
            headers: reqHeaders,
            body: JSON.stringify({
                url: url,
                alias: alias,
            })
        })
        if (!response.ok) {
            const errorData = await response.json();
            console.error("Error creating short link:", errorData);
            throw new Error(`Something went wrong`)
        }
        const {data: resultData} = await response.json()
        const data = {
            id: generateId(resultData.id),
            prodId: resultData.id,
            createdAt: resultData.created_datetime,
            shortUrl: resultData.short_url,
            destination: resultData.url,
            expiredAt: resultData.active_before_datetime,
        }
        console.log(data)
        
       return {data, error: null};
    } catch (error) {
        console.error(error)
        return {data: null, error};
    }
    
}

export async function deleteLink(id: string) {
    const reqHeaders = new Headers();
    reqHeaders.append("Content-Type", "Application/json")
    reqHeaders.append("X-Api-Key", import.meta.env.PUBLIC_LIX)

    try {
        const response = await fetch(`https://lix.li/api/1.0/links/${id}`, {
            method: "DELETE",
            headers: reqHeaders,
        })
        if (!response.ok) {
            throw new Error(`Something went wrong`)
        }
        const {data: resultData} = await response.json()
        console.log(resultData)
        
       return {data: resultData, error: null};
    } catch (error) {
        console.error(error)
        return {data: null, error};
    }
}