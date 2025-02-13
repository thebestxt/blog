export function useWebsiteLog() {
    const api = 'https://mynbxuanbro.thebestxt.cc/blog/visitLog'
    const url = location.href
    
    return {
        log: () => fetch(`${api}?url=${url}`)
    }
}