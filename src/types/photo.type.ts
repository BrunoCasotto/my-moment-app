export interface Photo {
  id?: string
  size?: number
  imageUrl: string
  imageAlt: string
  tags: string[]
  metadata?: {
    date?: string
    camera?: string
    iso?: string
    aperture?: string
    focal?: string
  }
  height?: 'square' | 'video' | 'tall'
}

export interface NonSerializedPhoto {
  hash: string
  filename: string
  filepath: string
  size: number
  takeDate?: string
  tags?: string
}