import { NonSerializedPhoto } from "@/types/photo.type";

export {};

declare global {
  interface Window {
    api: {
      scanFolder(): NonSerializedPhoto[];
      getPreviousImages({
        pageSize: number,
        page: number,
      }): NonSerializedPhoto[]
    };
  }
}