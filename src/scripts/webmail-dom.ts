export interface ClientEmailItem {
  id: string;
  folder: string;
  from_addr: string;
  from_name: string;
  to_addr: string;
  cc_addr: string;
  bcc_addr: string;
  subject: string;
  text_body: string;
  html_body: string;
  has_external_images?: boolean;
  message_id: string;
  in_reply_to: string;
  is_read: number;
  is_starred: number;
  created_at: string;
}

export interface ClientMailboxSettings {
  display_name: string;
  backup_email: string;
  auto_forward: boolean;
  signature: string;
}

export function escapeHtmlClient(value: string): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function formatMailDate(iso: string, isFa: boolean): string {
  try {
    return new Intl.DateTimeFormat(isFa ? "fa-IR" : "en-US", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function extractReplyRecipient(msg: ClientEmailItem): string {
  if (
    msg.from_addr &&
    msg.from_addr.startsWith("website-form@") &&
    msg.text_body
  ) {
    const match = msg.text_body.match(
      /^Reply-To Email:\s*([^\s@]+@[^\s@]+\.[^\s@]+)$/m,
    );
    if (match?.[1]) {
      return match[1].trim();
    }
  }
  return msg.from_addr;
}

export function buildSandboxedEmailSrcdoc(
  sanitizedHtml: string,
  allowExternalImages: boolean,
): string {
  const imgPolicy = allowExternalImages
    ? "img-src data: cid: https: http:;"
    : "img-src data: cid:;";
  const csp = `default-src 'none'; style-src 'unsafe-inline'; ${imgPolicy} font-src 'none'; connect-src 'none'; media-src 'none'; form-action 'none';`;

  // Defense-in-depth: also strip remote http(s) image src/srcset attributes unless explicitly opted in
  const bodyHtml = allowExternalImages
    ? sanitizedHtml
    : sanitizedHtml
        .replace(
          /(<img\b[^>]*?)\b(src|srcset)\s*=\s*(['"])\s*https?:\/\/[^'"]*\3/gi,
          '$1data-blocked-$2=""',
        )
        .replace(/url\(\s*(['"]?)\s*https?:\/\/[^)]*\)/gi, "none");

  return `<!doctype html><html><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="${csp}"><meta name="viewport" content="width=device-width,initial-scale=1"><base target="_blank"><style>*{box-sizing:border-box}body{margin:16px;font-family:system-ui,-apple-system,sans-serif;font-size:14px;line-height:1.7;color:#101E19;word-break:break-word;overflow-x:auto}img{max-width:100%;height:auto}table{max-width:100%}a{color:#0F6E43}</style></head><body>${bodyHtml}</body></html>`;
}

export function renderEmailBody(
  container: HTMLElement,
  msg: ClientEmailItem,
  isFa: boolean,
  allowExternalImages: boolean,
): void {
  container.textContent = "";
  if (msg.html_body) {
    const frame = document.createElement("iframe");
    // Allow opening verified links in new tab while keeping scripts & same-origin access strictly blocked
    frame.setAttribute(
      "sandbox",
      "allow-popups allow-popups-to-escape-sandbox",
    );
    frame.setAttribute("referrerpolicy", "no-referrer");
    frame.setAttribute(
      "title",
      isFa ? "متن پیام ایمیل" : "Email message content",
    );
    frame.className =
      "h-[68dvh] min-h-[460px] w-full rounded-lg border border-border bg-white lg:h-[calc(100dvh-330px)]";
    frame.srcdoc = buildSandboxedEmailSrcdoc(
      msg.html_body,
      allowExternalImages,
    );
    container.appendChild(frame);
  } else {
    const pre = document.createElement("pre");
    pre.className = "whitespace-pre-wrap font-sans text-sm leading-7 text-ink";
    pre.textContent = msg.text_body || "";
    container.appendChild(pre);
  }
}

export function updateStarVisual(
  btn: Element | null,
  starred: boolean | number,
): void {
  if (!btn) return;
  const isStarred = Boolean(starred);
  const svg = btn.querySelector("svg");
  if (svg) {
    svg.setAttribute("fill", isStarred ? "currentColor" : "none");
  }
  btn.classList.toggle("text-amber-500", isStarred);
  btn.classList.toggle("text-ink-muted", !isStarred);
}
