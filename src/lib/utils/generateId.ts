export function generateId(salt: string): string {
    const timestamp = Date.now().toString(36); // Convert current timestamp to base36
    const randomPart = Math.random().toString(36).substring(2, 8); // Generate a random string
    const hash = btoa(salt + timestamp + randomPart); // Create a simple hash using base64 encoding
    
    return hash.substring(0, 22); // Return the first 12 characters of the hash
}