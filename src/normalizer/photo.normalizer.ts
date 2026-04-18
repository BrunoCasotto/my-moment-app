import { Photo, NonSerializedPhoto } from "@/types/photo.type"

export const normalizePhoto = (photo: NonSerializedPhoto): Photo => {
	const tags = photo.tags ? photo.tags.split(',').map(tag => tag.trim()).filter(tag => tag.length > 0) : []
	console.log(photo.tags, tags);
	return {
		imageUrl: `file:///${photo.filepath}`,
		size: photo.size,
		imageAlt: photo.filename,
		tags
	}
}
