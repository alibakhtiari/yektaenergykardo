import {
  escapeHtmlClient,
  formatMailDate,
  renderEmailBody,
  updateStarVisual,
  type ClientEmailItem,
  type ClientMailboxSettings,
} from './webmail-dom';
import { initWebmailModals } from './webmail-modals';

function initLoginForm(): void {
  const loginForm = document.getElementById('webmail-login-form');
  if (!(loginForm instanceof HTMLFormElement)) return;

  const errEl = document.getElementById('login-error');
  const btnEl = document.getElementById('login-submit-btn');

  loginForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    const data = new FormData(loginForm);
    const email = String(data.get('email') || '').trim();
    const password = String(data.get('password') || '');
    if (errEl) errEl.hidden = true;
    if (btnEl instanceof HTMLButtonElement) btnEl.disabled = true;

    try {
      const res = await fetch('/api/webmail/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const json = (await res.json()) as { error?: string };
      if (!res.ok) {
        if (errEl) {
          errEl.textContent = json.error || 'Authentication failed.';
          errEl.hidden = false;
        }
        return;
      }
      window.location.reload();
    } catch {
      if (errEl) {
        errEl.textContent = 'Network error. Please try again.';
        errEl.hidden = false;
      }
    } finally {
      if (btnEl instanceof HTMLButtonElement) btnEl.disabled = false;
    }
  });
}

function initWebmailWorkspace(): void {
  const appEl = document.getElementById('webmail-app');
  if (!appEl) return;

  const isFa = appEl.getAttribute('data-locale') === 'fa';
  const myEmail = (appEl.getAttribute('data-mailbox') || '').toLowerCase();
  let currentFolder = 'inbox';
  let currentQuery = '';
  let unreadOnly = false;
  let currentMessage: ClientEmailItem | null = null;
  let allowExternalImagesForCurrent = false;
  const selectedIds = new Set<string>();
  let mailboxSettings: ClientMailboxSettings = {
    display_name: '',
    backup_email: '',
    auto_forward: false,
    signature: '',
  };

  const listSection = document.getElementById('mail-list-section');
  const readerSection = document.getElementById('mail-reader-section');
  const mobileBackBtn = document.getElementById('mobile-back-to-list-btn');
  const listEl = document.getElementById('mail-list');
  const searchInput = document.getElementById('mail-search-input');
  const unreadFilterBtn = document.getElementById('unread-filter-btn');
  const selectAllCheckbox = document.getElementById('select-all-checkbox');
  const bulkActionsBar = document.getElementById('bulk-actions-bar');
  const emptyTrashBtn = document.getElementById('empty-trash-btn');

  const readerEmpty = document.getElementById('mail-reader-empty');
  const readerEl = document.getElementById('mail-reader');
  const subjectEl = document.getElementById('reader-subject');
  const fromEl = document.getElementById('reader-from');
  const toEl = document.getElementById('reader-to');
  const ccWrap = document.getElementById('reader-cc-wrap');
  const ccEl = document.getElementById('reader-cc');
  const bccWrap = document.getElementById('reader-bcc-wrap');
  const bccEl = document.getElementById('reader-bcc');
  const dateEl = document.getElementById('reader-date');
  const bodyEl = document.getElementById('reader-body');
  const externalBanner = document.getElementById('external-images-banner');
  const loadExternalBtn = document.getElementById('load-external-images-btn');

  const starBtn = document.getElementById('reader-star-btn');
  const toggleReadBtn = document.getElementById('reader-toggle-read-btn');
  const archiveBtn = document.getElementById('reader-archive-btn');
  const spamBtn = document.getElementById('reader-spam-btn');
  const deleteBtn = document.getElementById('reader-delete-btn');
  const refreshBtn = document.getElementById('refresh-mail-btn');
  const logoutBtn = document.getElementById('logout-btn');

  const countEls: Record<string, Element | null> = {
    unread: document.querySelector('[data-count-unread]'),
    starred: document.querySelector('[data-count-starred]'),
    sent: document.querySelector('[data-count-sent]'),
    drafts: document.querySelector('[data-count-drafts]'),
    archive: document.querySelector('[data-count-archive]'),
    spam: document.querySelector('[data-count-spam]'),
    trash: document.querySelector('[data-count-trash]'),
  };

  function showMobileReader(show: boolean): void {
    if (!listSection || !readerSection) return;
    listSection.classList.toggle('hidden', show);
    readerSection.classList.toggle('hidden', !show);
    readerSection.classList.toggle('flex', show);
  }

  mobileBackBtn?.addEventListener('click', () => showMobileReader(false));

  function syncBulkBar(): void {
    if (bulkActionsBar) bulkActionsBar.hidden = selectedIds.size === 0;
  }

  async function loadSettings(): Promise<void> {
    try {
      const res = await fetch('/api/webmail/settings');
      if (!res.ok) return;
      const data = (await res.json()) as { settings?: ClientMailboxSettings };
      if (data.settings) mailboxSettings = data.settings;
    } catch {
      // Ignore network hiccup
    }
  }

  async function loadMessages(): Promise<void> {
    if (!listEl) return;
    listEl.innerHTML = `<p class="p-6 text-center text-sm text-ink-muted">${isFa ? 'در حال بارگذاری...' : 'Loading...'}</p>`;
    try {
      const params = new URLSearchParams({ folder: currentFolder });
      if (currentQuery) params.set('q', currentQuery);
      if (unreadOnly) params.set('unread', '1');
      const res = await fetch(`/api/webmail/messages?${params.toString()}`);
      if (res.status === 401) {
        window.location.reload();
        return;
      }
      const data = (await res.json()) as {
        counts?: Record<string, number>;
        items?: ClientEmailItem[];
      };
      const counts = data.counts || {};
      Object.entries(countEls).forEach(([key, el]) => {
        if (el) el.textContent = String(counts[key] ?? 0);
      });
      if (emptyTrashBtn) {
        emptyTrashBtn.hidden = !(currentFolder === 'trash' && Number(counts.trash || 0) > 0);
      }

      const items = data.items || [];
      selectedIds.clear();
      if (selectAllCheckbox instanceof HTMLInputElement) selectAllCheckbox.checked = false;
      syncBulkBar();

      if (items.length === 0) {
        listEl.innerHTML = `<p class="p-6 text-center text-sm text-ink-muted">${isFa ? 'پیامی در این پوشه وجود ندارد.' : 'No messages in this folder.'}</p>`;
        return;
      }

      listEl.innerHTML = '';
      items.forEach((msg) => {
        const row = document.createElement('div');
        const isSelected = currentMessage && currentMessage.id === msg.id;
        row.className = [
          'flex items-start gap-2 p-3 transition-colors hover:bg-surface-subtle/70',
          isSelected ? 'bg-accent-tint/60' : '',
        ].join(' ');

        const cbLabel = document.createElement('label');
        cbLabel.className = 'inline-flex min-h-[32px] min-w-[32px] shrink-0 cursor-pointer items-center justify-center rounded hover:bg-surface-subtle';
        const cb = document.createElement('input');
        cb.type = 'checkbox';
        cb.className = 'h-4 w-4 accent-accent';
        cb.setAttribute('data-msg-checkbox', msg.id);
        cb.setAttribute('aria-label', msg.subject || 'Select message');
        cb.addEventListener('change', () => {
          if (cb.checked) selectedIds.add(msg.id);
          else selectedIds.delete(msg.id);
          syncBulkBar();
        });
        cbLabel.appendChild(cb);

        const starToggle = document.createElement('button');
        starToggle.type = 'button';
        starToggle.className = 'inline-flex min-h-[32px] min-w-[32px] shrink-0 items-center justify-center rounded hover:bg-surface-subtle hover:text-amber-500';
        starToggle.setAttribute('aria-label', isFa ? 'ستاره' : 'Star');
        starToggle.innerHTML = `<svg class="h-4 w-4" viewBox="0 0 24 24" fill="${msg.is_starred ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>`;
        updateStarVisual(starToggle, msg.is_starred);
        starToggle.addEventListener('click', async (e) => {
          e.stopPropagation();
          const next = !msg.is_starred;
          await fetch(`/api/webmail/messages/${encodeURIComponent(msg.id)}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ is_starred: next }),
          });
          loadMessages();
        });

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'flex min-w-0 flex-1 flex-col gap-1 py-0.5 text-start';
        const peer =
          currentFolder === 'sent' || currentFolder === 'drafts'
            ? msg.to_addr || (isFa ? '(بدون گیرنده)' : '(No recipient)')
            : msg.from_name || msg.from_addr;
        btn.innerHTML = `
          <div class="flex items-center justify-between gap-2">
            <span class="flex min-w-0 items-center gap-2 truncate text-xs ${msg.is_read ? 'font-medium text-ink-muted' : 'font-bold text-ink'}">
              ${msg.is_read ? '' : '<span class="inline-block h-2 w-2 shrink-0 rounded-full bg-accent"></span>'}
              <span dir="ltr" class="truncate">${escapeHtmlClient(peer)}</span>
            </span>
            <span class="shrink-0 text-xs text-ink-muted tabular-nums">${escapeHtmlClient(formatMailDate(msg.created_at, isFa))}</span>
          </div>
          <p class="truncate text-sm ${msg.is_read ? 'font-medium text-ink' : 'font-bold text-ink'}">${escapeHtmlClient(msg.subject)}</p>
          <p class="truncate text-xs text-ink-muted">${escapeHtmlClient(msg.text_body || '')}</p>
        `;
        btn.addEventListener('click', () => openMessage(msg.id));

        row.appendChild(cbLabel);
        row.appendChild(starToggle);
        row.appendChild(btn);
        listEl.appendChild(row);
      });
    } catch {
      listEl.innerHTML = `<p class="p-6 text-center text-sm text-red-700">${isFa ? 'خطا در دریافت پیام‌ها.' : 'Failed to load messages.'}</p>`;
    }
  }

  const modals = initWebmailModals({
    isFa,
    myEmail,
    getCurrentMessage: () => currentMessage,
    getSettings: () => mailboxSettings,
    setSettings: (next) => {
      mailboxSettings = next;
    },
    reloadSettingsFromServer: loadSettings,
    reloadMessages: loadMessages,
  });

  async function openMessage(id: string): Promise<void> {
    const res = await fetch(`/api/webmail/messages/${encodeURIComponent(id)}`);
    if (!res.ok) return;
    const { message } = (await res.json()) as { message: ClientEmailItem };
    currentMessage = message;
    allowExternalImagesForCurrent = false;

    if (message.folder === 'drafts') {
      modals.openCompose({
        draftId: message.id,
        to: message.to_addr || '',
        cc: message.cc_addr || '',
        bcc: message.bcc_addr || '',
        subject: message.subject === '(Draft)' ? '' : message.subject,
        text: message.text_body || '',
        inReplyTo: message.in_reply_to || '',
        skipSignature: true,
      });
      return;
    }

    if (readerEmpty) readerEmpty.hidden = true;
    if (readerEl) readerEl.hidden = false;
    showMobileReader(true);
    if (subjectEl) subjectEl.textContent = message.subject;
    if (fromEl) {
      fromEl.textContent = message.from_name
        ? `${message.from_name} <${message.from_addr}>`
        : message.from_addr;
    }
    if (toEl) toEl.textContent = message.to_addr;
    if (ccWrap && ccEl) {
      ccWrap.hidden = !message.cc_addr;
      ccEl.textContent = message.cc_addr || '';
    }
    if (bccWrap && bccEl) {
      bccWrap.hidden = !message.bcc_addr;
      bccEl.textContent = message.bcc_addr || '';
    }
    if (dateEl) dateEl.textContent = formatMailDate(message.created_at, isFa);
    updateStarVisual(starBtn, message.is_starred);

    if (externalBanner) {
      externalBanner.hidden = !message.has_external_images;
    }
    if (bodyEl) {
      renderEmailBody(bodyEl, message, isFa, false);
    }
    loadMessages();
  }

  loadExternalBtn?.addEventListener('click', () => {
    if (!currentMessage || !bodyEl) return;
    allowExternalImagesForCurrent = true;
    if (externalBanner) externalBanner.hidden = true;
    renderEmailBody(bodyEl, currentMessage, isFa, allowExternalImagesForCurrent);
  });

  document.querySelectorAll('[data-folder-btn]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const folder = btn.getAttribute('data-folder-btn');
      if (!folder) return;
      currentFolder = folder;
      currentMessage = null;
      showMobileReader(false);
      if (readerEmpty) readerEmpty.hidden = false;
      if (readerEl) readerEl.hidden = true;

      document.querySelectorAll('[data-folder-btn]').forEach((b) => {
        const active = b.getAttribute('data-folder-btn') === folder;
        b.setAttribute('aria-pressed', String(active));
        b.classList.toggle('border-accent', active);
        b.classList.toggle('bg-accent-tint', active);
        b.classList.toggle('text-accent', active);
        b.classList.toggle('font-semibold', active);
        b.classList.toggle('border-border', !active);
        b.classList.toggle('bg-surface', !active);
        b.classList.toggle('text-ink', !active);
      });
      loadMessages();
    });
  });

  let searchTimer: ReturnType<typeof setTimeout> | undefined;
  if (searchInput instanceof HTMLInputElement) {
    searchInput.addEventListener('input', () => {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => {
        currentQuery = searchInput.value.trim();
        loadMessages();
      }, 240);
    });
  }

  unreadFilterBtn?.addEventListener('click', () => {
    unreadOnly = !unreadOnly;
    unreadFilterBtn.setAttribute('aria-pressed', String(unreadOnly));
    unreadFilterBtn.classList.toggle('border-accent', unreadOnly);
    unreadFilterBtn.classList.toggle('bg-accent-tint', unreadOnly);
    unreadFilterBtn.classList.toggle('text-accent', unreadOnly);
    loadMessages();
  });

  if (selectAllCheckbox instanceof HTMLInputElement) {
    selectAllCheckbox.addEventListener('change', () => {
      selectedIds.clear();
      document.querySelectorAll('[data-msg-checkbox]').forEach((box) => {
        if (box instanceof HTMLInputElement) {
          box.checked = selectAllCheckbox.checked;
          const id = box.getAttribute('data-msg-checkbox');
          if (selectAllCheckbox.checked && id) selectedIds.add(id);
        }
      });
      syncBulkBar();
    });
  }

  document.querySelectorAll('[data-bulk-action]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const action = btn.getAttribute('data-bulk-action');
      if (!action || selectedIds.size === 0) return;
      const ids = Array.from(selectedIds);
      const payload =
        action === 'archive' || action === 'spam'
          ? { ids, action: 'move', folder: action }
          : { ids, action };
      await fetch('/api/webmail/messages', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (currentMessage && selectedIds.has(currentMessage.id) && (action === 'archive' || action === 'spam' || action === 'delete')) {
        currentMessage = null;
        if (readerEmpty) readerEmpty.hidden = false;
        if (readerEl) readerEl.hidden = true;
      }
      loadMessages();
    });
  });

  emptyTrashBtn?.addEventListener('click', async () => {
    await fetch('/api/webmail/messages', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ emptyTrash: true }),
    });
    currentMessage = null;
    if (readerEmpty) readerEmpty.hidden = false;
    if (readerEl) readerEl.hidden = true;
    loadMessages();
  });

  refreshBtn?.addEventListener('click', () => loadMessages());

  logoutBtn?.addEventListener('click', async () => {
    await fetch('/api/webmail/logout', { method: 'POST' });
    window.location.reload();
  });

  starBtn?.addEventListener('click', async () => {
    if (!currentMessage) return;
    const next = !currentMessage.is_starred;
    await fetch(`/api/webmail/messages/${encodeURIComponent(currentMessage.id)}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ is_starred: next }),
    });
    currentMessage.is_starred = next ? 1 : 0;
    updateStarVisual(starBtn, next);
    loadMessages();
  });

  toggleReadBtn?.addEventListener('click', async () => {
    if (!currentMessage) return;
    await fetch(`/api/webmail/messages/${encodeURIComponent(currentMessage.id)}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ is_read: false }),
    });
    loadMessages();
  });

  async function moveCurrentMessage(folder: string): Promise<void> {
    if (!currentMessage) return;
    await fetch(`/api/webmail/messages/${encodeURIComponent(currentMessage.id)}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ folder }),
    });
    currentMessage = null;
    showMobileReader(false);
    if (readerEmpty) readerEmpty.hidden = false;
    if (readerEl) readerEl.hidden = true;
    loadMessages();
  }

  archiveBtn?.addEventListener('click', () => moveCurrentMessage('archive'));
  spamBtn?.addEventListener('click', () => moveCurrentMessage('spam'));

  deleteBtn?.addEventListener('click', async () => {
    if (!currentMessage) return;
    await fetch(`/api/webmail/messages/${encodeURIComponent(currentMessage.id)}`, {
      method: 'DELETE',
    });
    currentMessage = null;
    showMobileReader(false);
    if (readerEmpty) readerEmpty.hidden = false;
    if (readerEl) readerEl.hidden = true;
    loadMessages();
  });

  loadSettings();
  loadMessages();
}

initLoginForm();
initWebmailWorkspace();
