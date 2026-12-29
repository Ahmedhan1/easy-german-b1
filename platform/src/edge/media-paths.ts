/** The media library: files that live in R2 and are never part of an application deploy. */
export const MEDIA_BUCKET = "dabei-media";
/** The large PDFs belong to subscriptions: their bucket never gets an address of its own, that of the recordings may. */
export const PAPERS_BUCKET = "dabei-papers";
export const bucketOf = (key: string) => (key.endsWith(".pdf") ? PAPERS_BUCKET : MEDIA_BUCKET);

const MEDIA = /^\/(?:voice\/[\w-]+\.mp3|learn\/lv\/[\w-]+\/[\w-]+\.pdf)$/;

export const isMediaPath = (pathname: string): boolean => MEDIA.test(pathname);
