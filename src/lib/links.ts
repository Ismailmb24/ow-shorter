import { load, save } from "./repository";
import type { LinkRes } from "./services/links";

export type Link = LinkRes & {
    title: string,
    tags: string[],
}

export const loadLinks = (): Link[] => {
    return load("links") as Link[] || [];
};

export const addLink = (link: Link) => {
    const links = loadLinks() || [];
    links.push(link);
    save("links", links);
}