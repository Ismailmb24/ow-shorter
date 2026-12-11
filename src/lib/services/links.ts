import { load, save } from "../repository";
import { generateId } from "../utils/generateId";

export type Link = {
    id: string,
    prodId: string,
    shortUrl: string,
    destination: string,
    createdAt: string,
    expiredAt: string | null,
    title: string | null,
    logo?: string,
    tags: string[],
}

// Load links from local storage
export const loadLinks = (): Link[] => {
    return load("links") as Link[] || [];
}

// Save links to local storage
export const addLink = (link: Link) => {
    try {
        // Load links first, then add the new link
        const links = loadLinks();
        links.push(link);

        // Save the updated links array back to local storage
        save("links", links);
    } catch (error) {
        console.error("Failed to save link to local storage: ", error);
        throw new Error("Failed to save link to local storage: ", {
            cause: error,
        })
    }
}

export async function createShortLink(
    url: string,
    title: string,
    logo?: string,
    tags?: string[],
): Promise<{
    data: Link | null,
    error: unknown | null
}> {
    const reqHeaders = new Headers();
    reqHeaders.append("Content-Type", "Application/json")
    reqHeaders.append("X-Api-Key", import.meta.env.PUBLIC_LIX_API_KEY)

    try {
        const response = await fetch("https://lix.li/api/1.0/links", {
            method: "POST",
            headers: reqHeaders,
            body: JSON.stringify({
                url: url,
                title: title,
            })
        })
        if (!response.ok) {
            const errorData = await response.json();
            if (response.status === 401) throw new Error("Unauthorized: Invalid API Key")
            if (response.status === 422) throw new Error(errorData?.error_message || "Exceeded plan limit")
            console.error(errorData?.error_message)
            throw new Error(`Failed to create short link: ${errorData?.error_message || "Unknown error"}`)
        }
        const {data: resultData} = await response.json()

        const data = {
            id: generateId("link"),
            prodId: resultData.id as string,
            createdAt: resultData.created_datetime as string,
            shortUrl: resultData.short_url as string,
            destination: resultData.url as string,
            expiredAt: resultData.active_before_datetime as string ,
            title: title,
            tags: tags || [],
            logo: logo,
        }

                
        // Store the new link in local storage
        addLink(data)
        
       return {data, error: null}
    } catch (error) {
        console.error(error)
        return {data: null, error}
    }
    
}

// Remove a link: delete from live API, then remove from localStorage
export const removeLink = async (localId: string) => {
    try {
        const links = loadLinks();
        const link = links.find((l) => l.id === localId);
        if (!link) throw new Error("Link not found");

        const { error } = await deleteLink(link.prodId);
        if (error) throw error;

        const filtered = links.filter((l) => l.id !== localId);
        save("links", filtered);

        return { data: null, error: null };
    } catch (error) {
        return { data: null, error };
    }
};

export async function deleteLink(id: string) {
    const reqHeaders = new Headers();
    reqHeaders.append("Content-Type", "Application/json")
    reqHeaders.append("X-Api-Key", import.meta.env.PUBLIC_LIX_API_KEY)

    try {
        const baseUrl = import.meta.env.DEV ? "/api/lix" : "https://lix.li";
        const response = await fetch(`${baseUrl}/api/1.0/links/${id}`, {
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