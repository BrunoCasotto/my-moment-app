import { Photo, NonSerializedPhoto } from '@/types/photo.type'

const formatDate = (dateValue?: string) => {
  if (!dateValue) return undefined
  const date = new Date(dateValue)
  if (Number.isNaN(date.getTime())) return undefined

  return date.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  })
}

export const normalizePhoto = (photo: NonSerializedPhoto): Photo => {
  const tags = photo.tags
    ? photo.tags.split(',').map(tag => tag.trim()).filter(tag => tag.length > 0)
    : []

  return {
    id: photo.hash,
    imageUrl: `file:///${photo.filepath}`,
    size: photo.size,
    imageAlt: photo.filename,
    tags,
    metadata: {
      date: formatDate(photo.takeDate),
    },
  }
}
