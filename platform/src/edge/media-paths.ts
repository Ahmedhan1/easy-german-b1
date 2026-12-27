/** The media library: files that live in R2 and are never part of an application deploy. */
export const MEDIA_BUCKET = "dabei-media";

const MEDIA = /^\/(?:voice\/[\w-]+\.mp3|learn\/lv\/[\w-]+\/[\w-]+\.pdf)$/;

export const isMediaPath = (pathname: string): boolean => MEDIA.test(pathname);
