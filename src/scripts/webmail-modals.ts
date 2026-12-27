import { closeTopLayer } from "./dialog-utils";
import {
  extractReplyRecipient,
  type ClientEmailItem,
  type ClientMailboxSettings,
} from "./webmail-dom";

export interface ComposePrefill {
  draftId?: string;
  to?: string;
  cc?: string;
  bcc?: string;
  subject?: string;
  text?: string;
  inReplyTo?: string;
  skipSignature?: boolean;
}

export interface WebmailModalContext {
  isFa: boolean;
  myEmail: string;
  getCurrentMessage: () => ClientEmailItem | null;
  getSettings: () => ClientMailboxSettings;
  setSettings: (next: ClientMailboxSettings) => void;
  reloadSettingsFromServer: () => Promise<void>;
  reloadMessages: () => Promise<void>;
}

export function initWebmailModals(ctx: WebmailModalContext): {
  openCompose: (prefill?: ComposePrefill) => void;
} {
  const composeDialog = document.getElementById("compose-dialog");
  const openComposeBtn = document.getElementById("open-compose-btn");
  const closeComposeBtn = document.getElementById("close-compose-btn");
  const cancelComposeBtn = document.getElementById("cancel-compose-btn");
  const saveDraftBtn = document.getElementById("save-draft-btn");
  const composeForm = document.getElementById("compose-form");
  const composeError = document.getElementById("compose-error");
  const composeStatus = document.getElementById("compose-status");
  const sendEmailBtn = document.getElementById("send-email-btn");

  const replyBtn = document.getElementById("reader-reply-btn");
  const replyAllBtn = document.getElementById("reader-reply-all-btn");
  const forwardBtn = document.getElementById("reader-forward-btn");

  const settingsDialog = document.getElementById("settings-dialog");
  const openSettingsBtn = document.getElementById("open-settings-btn");
  const closeSettingsBtn = document.getElementById("close-settings-btn");
  const cancelSettingsBtn = document.getElementById("cancel-settings-btn");
  const settingsForm = document.getElementById("settings-form");
  const settingsError = document.getElementById("settings-error");
  const settingsStatus = document.getElementById("settings-status");
  const saveSettingsBtn = document.getElementById("save-settings-btn");

  function openCompose(prefill: ComposePrefill = {}): void {
    if (!(composeDialog instanceof HTMLDialogElement)) return;
    const toInput = document.getElementById("compose-to");
    const ccInput = document.getElementById("compose-cc");
    const bccInput = document.getElementById("compose-bcc");
    const subjInput = document.getElementById("compose-subject");
    const textInput = document.getElementById("compose-text");
    const replyInput = document.getElementById("compose-in-reply-to");
    const draftInput = document.getElementById("compose-draft-id");

    const settings = ctx.getSettings();
    const sigBlock =
      !prefill.skipSignature && settings.signature
        ? `\n\n--\n${settings.signature}`
        : "";
    const bodyVal = prefill.text
      ? `${sigBlock ? `${sigBlock}\n\n` : ""}${prefill.text}`
      : sigBlock;

    if (toInput instanceof HTMLInputElement) toInput.value = prefill.to || "";
    if (ccInput instanceof HTMLInputElement) ccInput.value = prefill.cc || "";
    if (bccInput instanceof HTMLInputElement)
      bccInput.value = prefill.bcc || "";
    if (subjInput instanceof HTMLInputElement)
      subjInput.value = prefill.subject || "";
    if (textInput instanceof HTMLTextAreaElement) textInput.value = bodyVal;
    if (replyInput instanceof HTMLInputElement)
      replyInput.value = prefill.inReplyTo || "";
    if (draftInput instanceof HTMLInputElement)
      draftInput.value = prefill.draftId || "";
    if (composeError) composeError.hidden = true;
    if (composeStatus) composeStatus.hidden = true;
    composeDialog.showModal();
  }

  openComposeBtn?.addEventListener("click", () => openCompose());

  replyBtn?.addEventListener("click", () => {
    const msg = ctx.getCurrentMessage();
    if (!msg) return;
    const replyToAddr = extractReplyRecipient(msg);
    const subj = msg.subject.startsWith("Re:")
      ? msg.subject
      : `Re: ${msg.subject}`;
    const quoted = `\n\n--- ${msg.from_addr} ---\n${msg.text_body || ""}`;
    openCompose({
      to: replyToAddr,
      subject: subj,
      text: quoted,
      inReplyTo: msg.message_id || "",
    });
  });

  replyAllBtn?.addEventListener("click", () => {
    const msg = ctx.getCurrentMessage();
    if (!msg) return;
    const replyToAddr = extractReplyRecipient(msg);
    const subj = msg.subject.startsWith("Re:")
      ? msg.subject
      : `Re: ${msg.subject}`;
    const allCc = [msg.to_addr, msg.cc_addr]
      .join(",")
      .split(",")
      .map((s) => s.trim())
      .filter(
        (s) =>
          s &&
          s.toLowerCase() !== ctx.myEmail &&
          s.toLowerCase() !== replyToAddr.toLowerCase(),
      )
      .join(", ");
    const quoted = `\n\n--- ${msg.from_addr} ---\n${msg.text_body || ""}`;
    openCompose({
      to: replyToAddr,
      cc: allCc,
      subject: subj,
      text: quoted,
      inReplyTo: msg.message_id || "",
    });
  });

  forwardBtn?.addEventListener("click", () => {
    const msg = ctx.getCurrentMessage();
    if (!msg) return;
    const subj = msg.subject.startsWith("Fwd:")
      ? msg.subject
      : `Fwd: ${msg.subject}`;
    const quoted = `\n\n--- Forwarded message ---\nFrom: ${msg.from_addr}\nDate: ${msg.created_at}\nSubject: ${msg.subject}\n\n${msg.text_body || ""}`;
    openCompose({ subject: subj, text: quoted });
  });

  [closeComposeBtn, cancelComposeBtn].forEach((btn) => {
    btn?.addEventListener("click", () => {
      if (composeDialog instanceof HTMLDialogElement)
        void closeTopLayer(composeDialog);
    });
  });
  composeDialog?.addEventListener("cancel", (event) => {
    if (composeDialog instanceof HTMLDialogElement) {
      event.preventDefault();
      void closeTopLayer(composeDialog);
    }
  });

  async function submitCompose(saveDraft: boolean): Promise<void> {
    if (!(composeForm instanceof HTMLFormElement)) return;
    const fd = new FormData(composeForm);
    if (composeError) composeError.hidden = true;
    if (composeStatus) composeStatus.hidden = true;
    if (sendEmailBtn instanceof HTMLButtonElement) sendEmailBtn.disabled = true;

    try {
      const res = await fetch("/api/webmail/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          to: fd.get("to"),
          cc: fd.get("cc"),
          bcc: fd.get("bcc"),
          subject: fd.get("subject"),
          text: fd.get("text"),
          inReplyTo: fd.get("inReplyTo"),
          draftId: fd.get("draftId"),
          saveDraft,
        }),
      });
      const json = (await res.json()) as { error?: string; draftId?: string };
      if (!res.ok) {
        if (composeError) {
          composeError.textContent = json.error || "Failed to send email.";
          composeError.hidden = false;
        }
        return;
      }
      if (saveDraft) {
        const draftInput = document.getElementById("compose-draft-id");
        if (draftInput instanceof HTMLInputElement && json.draftId)
          draftInput.value = json.draftId;
        if (composeStatus) {
          composeStatus.textContent = ctx.isFa
            ? "پیش‌نویس ذخیره شد."
            : "Draft saved.";
          composeStatus.hidden = false;
        }
        await ctx.reloadMessages();
        return;
      }
      if (composeStatus) {
        composeStatus.textContent = ctx.isFa
          ? "ایمیل با موفقیت ارسال شد."
          : "Email sent successfully.";
        composeStatus.hidden = false;
      }
      setTimeout(() => {
        if (composeDialog instanceof HTMLDialogElement)
          void closeTopLayer(composeDialog);
        ctx.reloadMessages();
      }, 600);
    } catch {
      if (composeError) {
        composeError.textContent = ctx.isFa
          ? "خطا در ارتباط با سرور."
          : "Network error while sending email.";
        composeError.hidden = false;
      }
    } finally {
      if (sendEmailBtn instanceof HTMLButtonElement)
        sendEmailBtn.disabled = false;
    }
  }

  composeForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    submitCompose(false);
  });
  saveDraftBtn?.addEventListener("click", () => submitCompose(true));

  openSettingsBtn?.addEventListener("click", async () => {
    if (!(settingsDialog instanceof HTMLDialogElement)) return;
    await ctx.reloadSettingsFromServer();
    const settings = ctx.getSettings();
    const dn = document.getElementById("setting-display-name");
    const be = document.getElementById("setting-backup-email");
    const af = document.getElementById("setting-auto-forward");
    const sig = document.getElementById("setting-signature");

    if (dn instanceof HTMLInputElement) dn.value = settings.display_name || "";
    if (be instanceof HTMLInputElement) be.value = settings.backup_email || "";
    if (af instanceof HTMLInputElement)
      af.checked = Boolean(settings.auto_forward);
    if (sig instanceof HTMLTextAreaElement)
      sig.value = settings.signature || "";
    ["setting-current-pw", "setting-new-pw", "setting-confirm-pw"].forEach(
      (id) => {
        const el = document.getElementById(id);
        if (el instanceof HTMLInputElement) el.value = "";
      },
    );
    if (settingsError) settingsError.hidden = true;
    if (settingsStatus) settingsStatus.hidden = true;
    settingsDialog.showModal();
  });

  [closeSettingsBtn, cancelSettingsBtn].forEach((btn) => {
    btn?.addEventListener("click", () => {
      if (settingsDialog instanceof HTMLDialogElement)
        void closeTopLayer(settingsDialog);
    });
  });
  settingsDialog?.addEventListener("cancel", (event) => {
    if (settingsDialog instanceof HTMLDialogElement) {
      event.preventDefault();
      void closeTopLayer(settingsDialog);
    }
  });

  settingsForm?.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!(settingsForm instanceof HTMLFormElement)) return;
    if (settingsError) settingsError.hidden = true;
    if (settingsStatus) settingsStatus.hidden = true;

    const fd = new FormData(settingsForm);
    const newPassword = String(fd.get("new_password") || "");
    const confirmPassword = String(fd.get("confirm_password") || "");
    const currentPassword = String(fd.get("current_password") || "");

    if (
      (newPassword || confirmPassword || currentPassword) &&
      newPassword !== confirmPassword
    ) {
      if (settingsError) {
        settingsError.textContent = ctx.isFa
          ? "رمز عبور جدید و تکرار آن یکسان نیستند."
          : "New password and confirmation do not match.";
        settingsError.hidden = false;
      }
      return;
    }

    if (saveSettingsBtn instanceof HTMLButtonElement)
      saveSettingsBtn.disabled = true;

    try {
      const res = await fetch("/api/webmail/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          display_name: fd.get("display_name"),
          backup_email: fd.get("backup_email"),
          auto_forward: fd.get("auto_forward") === "on",
          signature: fd.get("signature"),
          current_password: currentPassword,
          new_password: newPassword,
        }),
      });
      const json = (await res.json()) as {
        error?: string;
        passwordChanged?: boolean;
        settings?: ClientMailboxSettings;
      };
      if (!res.ok) {
        if (settingsError) {
          settingsError.textContent = json.error || "Failed to save settings.";
          settingsError.hidden = false;
        }
        return;
      }
      if (json.settings) ctx.setSettings(json.settings);
      if (settingsStatus) {
        settingsStatus.textContent = json.passwordChanged
          ? ctx.isFa
            ? "تنظیمات و رمز عبور با موفقیت ذخیره شد."
            : "Settings and password updated."
          : ctx.isFa
            ? "تنظیمات با موفقیت ذخیره شد."
            : "Settings saved successfully.";
        settingsStatus.hidden = false;
      }
      ["setting-current-pw", "setting-new-pw", "setting-confirm-pw"].forEach(
        (id) => {
          const el = document.getElementById(id);
          if (el instanceof HTMLInputElement) el.value = "";
        },
      );
    } catch {
      if (settingsError) {
        settingsError.textContent = ctx.isFa
          ? "خطا در ارتباط با سرور."
          : "Network error while saving settings.";
        settingsError.hidden = false;
      }
    } finally {
      if (saveSettingsBtn instanceof HTMLButtonElement)
        saveSettingsBtn.disabled = false;
    }
  });

  return { openCompose };
}
