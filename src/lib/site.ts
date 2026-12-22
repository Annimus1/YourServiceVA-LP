export const SITE_URL = "https://www.yourserviceva.com";

export function canonicalPath(pathname: string): string {
  if (!pathname || pathname === "/") return "/";
  const [path, ...rest] = pathname.split(/(?=[?#])/);
  const normalized = path.endsWith("/") || /\.[a-zA-Z0-9]+$/.test(path) ? path : `${path}/`;
  return `${normalized}${rest.join("")}`;
}

export function canonicalUrl(pathname: string): string {
  if (/^https?:\/\//i.test(pathname)) return pathname;
  return `${SITE_URL}${canonicalPath(pathname)}`;
}
