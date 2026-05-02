export const getExternalLinkTarget = (url: string) =>
  url.startsWith("mailto:") ? "_self" : "_blank";

export const getExternalLinkRel = (url: string) =>
  url.startsWith("mailto:") ? undefined : "noopener noreferrer";

export const getDisplayUrl = (url: string) =>
  url.startsWith("mailto:") ? url.replace("mailto:", "") : url.replace(/^https?:\/\//, "");
