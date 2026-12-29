<template>
  <div class="changelog-wrap">
    <div v-if="loading" class="cl-loading">
      <LoaderCircle class="spin" :size="24" :stroke-width="2" />
      <span>Loading changelog...</span>
    </div>

    <div v-else-if="error" class="cl-error ql-card">
      <CircleAlert :size="20" :stroke-width="2" />
      <span>Failed to load changelog.
        <a :href="githubUrl" target="_blank" rel="noopener noreferrer">View on GitHub
          →</a></span>
    </div>

    <div v-else class="cl-content vp-doc" v-html="renderedHtml" />
  </div>
</template>

<script setup lang="ts">
import { CircleAlert, LoaderCircle } from '@lucide/vue'
import { computed, ref, onMounted } from "vue";

const loading = ref(true);
const error = ref(false);
const renderedHtml = ref("");

// Only show what has actually been released. The changelog on the "master" branch gets new entries
// (for example a 4.6.1 section) before that version is published, so we ask GitHub for the latest
// release and read the changelog as it was at that release's tag. Entries newer than the release are
// also hidden, in case the tag's file already lists an unreleased version.
const REPO = "QL-Win/QuickLook";
const CACHE_KEY = "ql-latest-release";
const CACHE_MS = 5 * 60 * 1000; // GitHub allows 60 API calls an hour per visitor, so remember the answer briefly

// Where the text was read from: the release tag (such as "4.6.0"), or "master" if GitHub could not be asked.
// The "View on GitHub" link points at the same place.
const sourceRef = ref("master");
const githubUrl = computed(
  () => `https://github.com/${REPO}/blob/${encodeURIComponent(sourceRef.value)}/CHANGELOG.md`,
);

async function fetchLatestTag(): Promise<string | null> {
  try {
    const cached = JSON.parse(sessionStorage.getItem(CACHE_KEY) ?? "null");
    if (cached && Date.now() - cached.at < CACHE_MS && typeof cached.tag === "string") return cached.tag;
  } catch {
    // storage unavailable (private window, blocked): just ask GitHub
  }
  try {
    const res = await fetch(`https://api.github.com/repos/${REPO}/releases/latest`, {
      headers: { Accept: "application/vnd.github+json" },
    });
    if (!res.ok) return null;
    const tag = (await res.json()).tag_name;
    if (typeof tag !== "string" || !tag) return null;
    try {
      sessionStorage.setItem(CACHE_KEY, JSON.stringify({ tag, at: Date.now() }));
    } catch {
      // not being able to cache is fine
    }
    return tag;
  } catch {
    return null;
  }
}

// "v4.6.0" → [4, 6, 0]; anything that is not a version number → null
function parseVersion(text: string): number[] | null {
  const m = /^v?(\d+(?:\.\d+)*)/.exec(text.trim());
  return m ? m[1].split(".").map(Number) : null;
}

// > 0 when a is newer than b ("4.10.0" is newer than "4.9.0")
function compareVersions(a: number[], b: number[]): number {
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    const diff = (a[i] ?? 0) - (b[i] ?? 0);
    if (diff !== 0) return diff;
  }
  return 0;
}

// Drops every "## x.y.z" section that is newer than the latest release; older ones are kept
function hideUnreleased(md: string, released: number[]): string {
  return md
    .split(/(?=^## )/m)
    .filter((part) => {
      const version = part.startsWith("## ") ? parseVersion(part.slice(3)) : null;
      return !version || compareVersions(version, released) <= 0;
    })
    .join("");
}

async function fetchChangelog(ref: string): Promise<string | null> {
  const res = await fetch(`https://raw.githubusercontent.com/${REPO}/${encodeURIComponent(ref)}/CHANGELOG.md`);
  return res.ok ? res.text() : null;
}

// The changelog comes from another site, so any HTML inside it is turned into plain text
// first. Only the tags we create ourselves below end up in the page.
function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function parseMarkdown(md: string): string {
  return (
    escapeHtml(md)
      // blockquotes first (before any other rules); ">" is "&gt;" after escaping
      .replace(/^ *&gt; ?(.*)$/gm, (_, content) =>
        content.trim() ? `<blockquote>${content}</blockquote>` : ''
      )
      // h3 before h2 before h1 (order matters)
      .replace(/^### (.+)$/gm, "<h3>$1</h3>")
      .replace(/^## (.+)$/gm, "<h2>$1</h2>")
      .replace(/^# (.+)$/gm, "<h1>$1</h1>")
      // bold
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      // inline code
      .replace(/`([^`]+)`/g, "<code>$1</code>")
      // links
      .replace(
        // only http(s) links; javascript: and similar are left as plain text
        /\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g,
        '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>',
      )
      // unordered list items
      .replace(/^[-*] (.+)$/gm, "<li>$1</li>")
      // wrap consecutive <li> in <ul>
      .replace(/(<li>.*<\/li>\n?)+/g, (match) => `<ul>${match}</ul>`)
      // horizontal rules
      .replace(/^---$/gm, "<hr>")
      // paragraphs — lines that aren't already tags
      .replace(/^(?!<[a-z]|$)(.+)$/gm, "<p>$1</p>")
      // clean up empty lines
      .replace(/\n{3,}/g, "\n\n")
  );
}

onMounted(async () => {
  try {
    const tag = await fetchLatestTag();
    let text: string | null = null;
    if (tag) {
      text = await fetchChangelog(tag);
      if (text !== null) sourceRef.value = tag;
    }
    // No tag (GitHub unreachable) or the tag has no changelog file: use "master" instead
    if (text === null) text = await fetchChangelog("master");
    if (text === null) throw new Error("Failed to fetch");
    // Hide anything newer than the latest release (older entries all stay)
    const released = tag ? parseVersion(tag) : null;
    if (released) text = hideUnreleased(text, released);
    // Wrap each release (everything from one "##" to the next) in a card
    renderedHtml.value = parseMarkdown(text)
      .split(/(?=<h2>)/)
      .map((part) =>
        part.startsWith("<h2>") ? `<section class="release">${part}</section>` : part,
      )
      .join("");
  } catch {
    error.value = true;
  } finally {
    loading.value = false;
  }
});
</script>

<style scoped>
.changelog-wrap {
  margin: 1.5rem 0;
}

/* Timeline: :deep() reaches the HTML added with v-html */
.cl-content :deep(.release) {
  position: relative;
  margin-left: 6px;
  padding: 0 0 20px 28px;
  border-left: 1px solid var(--ql-line);
}

.cl-content :deep(.release)::before {
  content: "";
  position: absolute;
  left: -6px;
  top: 28px;
  width: 11px;
  height: 11px;
  border-radius: 50%;
  background: #2b95e8;
  box-shadow: 0 0 14px #2b95e8;
}

.cl-content :deep(.release) h2 {
  margin: 0 0 8px;
  padding-top: 16px;
  font-size: 1.25rem;
}

.cl-loading {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  color: var(--vp-c-text-3);
  font-size: 0.9rem;
  padding: 2rem 0;
}

.cl-error {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1.25rem 1.5rem;
  color: var(--vp-c-text-2);
  font-size: 0.9rem;
}

.cl-error a {
  color: var(--vp-c-brand-1);
  font-weight: 600;
}

.spin {
  animation: spinning 0.8s linear infinite;
  color: var(--vp-c-brand-1);
}

@keyframes spinning {
  from {
    transform: rotate(0deg);
  }

  to {
    transform: rotate(360deg);
  }
}
</style>
