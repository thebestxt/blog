export interface AlbumItem {
    title: string,
    describe?: string,
    createTime: string,
    position?: string,
    items: PhotoItem[]
}

export interface PhotoItem {
    title: string,
    url: string,
    describe?: string
}