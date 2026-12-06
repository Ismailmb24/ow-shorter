export function load(key: string): unknown {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : null;
}

export const save = (key: string, value: unknown): void => {
    localStorage.setItem(key, JSON.stringify(value));
};