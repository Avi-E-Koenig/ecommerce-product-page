import { createGallery } from "./gallery.js";

const galleryRoot = document.querySelector<HTMLElement>("[data-gallery]");
if (!galleryRoot) throw new Error("[data-gallery] not found");

createGallery(galleryRoot);
