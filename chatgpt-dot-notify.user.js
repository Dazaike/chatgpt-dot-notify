// ==UserScript==
// @name         ChatGPT Dot reply notifications
// @namespace    local.dot-notify
// @version      1.0.0
// @description  Desktop notification when your dot posts while you are in another tab or app
// @match        https://chatgpt.com/*
// @grant        GM_notification
// @grant        window.focus
// ==/UserScript==

(() => {
  'use strict';

  const QUIET_MS = 3000; // a reply counts as finished after this long without DOM changes
  // Timestamps and date separators that change on their own.
  const NOISE = /^(today|yesterday|just now|\d+\s*(s|m|h|d|sec|min|hour|day)s?( ago)?|\d{1,2}:\d{2}(\s*[ap]\.?m\.?)?)$/i;

  // Text diff instead of message selectors: ChatGPT's Dot markup is undocumented.
  const snapshot = () => {
    const counts = new Map();
    const text = (document.querySelector('main') ?? document.body).innerText;
    for (const raw of text.split('\n')) {
      const line = raw.trim();
      if (line && !NOISE.test(line)) counts.set(line, (counts.get(line) ?? 0) + 1);
    }
    return counts;
  };

  const onDot = () => /^\/dots(\/|$)/.test(location.pathname);

  let path = null; // path the baseline belongs to; null until the first load settles
  let seen = new Map();
  let timer;

  function settle() {
    if (!onDot()) {
      path = null;
      return;
    }
    const now = snapshot();
    // First render of a conversation is history, not a new reply.
    if (path === location.pathname && !document.hasFocus()) {
      const fresh = [...now].filter(([line, n]) => n > (seen.get(line) ?? 0)).map(([line]) => line);
      if (fresh.length) {
        GM_notification({
          title: 'Your dot replied',
          text: fresh.join(' ').slice(0, 200),
          tag: 'dot-reply',
          onclick: () => window.focus(),
        });
      }
    }
    path = location.pathname;
    seen = now;
  }

  const schedule = () => {
    clearTimeout(timer);
    timer = setTimeout(settle, QUIET_MS);
  };

  new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true, characterData: true });
  // Whatever is on screen when you leave (including your own message) has been seen.
  addEventListener('blur', () => {
    if (path === location.pathname) seen = snapshot();
  });
  schedule();
})();
