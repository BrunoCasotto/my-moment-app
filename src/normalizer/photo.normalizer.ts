import { Photo, NonSerializedPhoto } from "@/types/photo.type"

export const normalizePhoto = (photo: NonSerializedPhoto): Photo => {
	return {
		imageUrl: photo.filepath,
		size: photo.size,
		imageAlt: '',
		tags: []
	}
}
