const htmlTagPattern = /<\/?(article|aside|blockquote|br|code|div|em|h[1-6]|hr|li|ol|p|pre|section|span|strong|ul|a|img)\b[^>]*>/i;
const tagPattern = /<\/?([a-zA-Z][a-zA-Z0-9-]*)([^>]*)>/g;
const attributePattern = /([a-zA-Z_:][a-zA-Z0-9_:.-]*)\s*=\s*("([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/g;

const allowedTags = new Set([
  "a",
  "article",
  "aside",
  "blockquote",
  "br",
  "code",
  "div",
  "em",
  "h2",
  "h3",
  "h4",
  "hr",
  "img",
  "li",
  "ol",
  "p",
  "pre",
  "section",
  "span",
  "strong",
  "ul",
]);

const voidTags = new Set(["br", "hr", "img"]);
const globalAttributes = new Set(["aria-label"]);
const tagAttributes: Record<string, Set<string>> = {
  a: new Set(["href", "title", "target", "rel", "aria-label"]),
  img: new Set(["src", "alt", "title", "width", "height", "loading", "aria-label"]),
};

export function isHtmlContent(content: string) {
  return htmlTagPattern.test(content);
}

export function plainTextParagraphs(content: string) {
  return content
    .split(/\n{2,}/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
}

function escapeAttribute(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function isSafeUrl(value: string, allowImages = false) {
  const normalized = value.trim().replace(/[\u0000-\u001F\u007F\s]+/g, "");
  const lower = normalized.toLowerCase();

  if (
    lower.startsWith("javascript:") ||
    lower.startsWith("data:") ||
    lower.startsWith("vbscript:") ||
    lower.startsWith("file:")
  ) {
    return false;
  }

  if (allowImages) {
    return (
      lower.startsWith("https://") ||
      lower.startsWith("http://") ||
      lower.startsWith("/") ||
      lower.startsWith("./") ||
      lower.startsWith("../")
    );
  }

  return (
    lower.startsWith("https://") ||
    lower.startsWith("http://") ||
    lower.startsWith("mailto:") ||
    lower.startsWith("tel:") ||
    lower.startsWith("/") ||
    lower.startsWith("#") ||
    lower.startsWith("?") ||
    !lower.includes(":")
  );
}

function sanitizeAttributes(tagName: string, rawAttributes: string) {
  const allowedAttributes = new Set([
    ...globalAttributes,
    ...(tagAttributes[tagName] ?? new Set<string>()),
  ]);
  const attributes: string[] = [];
  let hasImageLoading = false;
  let hasAnchorRel = false;

  for (const match of rawAttributes.matchAll(attributePattern)) {
    const name = match[1].toLowerCase();
    const value = match[3] ?? match[4] ?? match[5] ?? "";

    if (name.startsWith("on") || !allowedAttributes.has(name)) continue;
    if ((name === "href" || name === "src") && !isSafeUrl(value, name === "src")) continue;
    if (name === "target" && !["_blank", "_self"].includes(value)) continue;
    if ((name === "width" || name === "height") && !/^\d{1,4}$/.test(value)) continue;
    if (name === "loading") hasImageLoading = true;
    if (name === "rel") hasAnchorRel = true;

    attributes.push(`${name}="${escapeAttribute(value)}"`);
  }

  if (tagName === "img" && !hasImageLoading) {
    attributes.push('loading="lazy"');
  }

  if (tagName === "a" && !hasAnchorRel) {
    attributes.push('rel="noopener noreferrer"');
  }

  return attributes.length ? ` ${attributes.join(" ")}` : "";
}

export function sanitizeBlogHtml(content: string) {
  const withoutDangerousBlocks = content
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<\s*(script|style|iframe|object|embed|svg|math)\b[\s\S]*?<\s*\/\s*\1\s*>/gi, "")
    .replace(/<\s*(script|style|iframe|object|embed|svg|math)\b[^>]*\/?>/gi, "");

  return withoutDangerousBlocks.replace(tagPattern, (fullMatch, rawTagName: string, rawAttributes: string) => {
    const tagName = rawTagName.toLowerCase();
    const isClosingTag = fullMatch.startsWith("</");

    if (!allowedTags.has(tagName)) return "";
    if (isClosingTag) return voidTags.has(tagName) ? "" : `</${tagName}>`;

    const attributes = sanitizeAttributes(tagName, rawAttributes);
    return voidTags.has(tagName) ? `<${tagName}${attributes}>` : `<${tagName}${attributes}>`;
  });
}
