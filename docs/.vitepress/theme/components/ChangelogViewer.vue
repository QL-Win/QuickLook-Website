<template>
  <div class="changelog-wrap">
    <div v-if="loading" class="cl-loading">
      <LoaderCircle class="spin" :size="24" :stroke-width="2" />
      <span>Loading changelog...</span>
    </div>

    <div v-else-if="error" class="cl-error ql-card">
      <CircleAlert :size="20" :stroke-width="2" />
      <span>Failed to load changelog.
        <a href="https://github.com/QL-Win/QuickLook/blob/master/CHANGELOG.md" target="_blank">View on GitHub
          →</a></span>
    </div>

    <div v-else class="cl-content vp-doc" v-html="renderedHtml" />
  </div>
</template>

<script setup lang="ts">
import { CircleAlert, LoaderCircle } from '@lucide/vue'
import { ref, onMounted } from "vue";

const loading = ref(true);
const error = ref(false);
const renderedHtml = ref("");

const RAW_URL =
  "https://raw.githubusercontent.com/QL-Win/QuickLook/master/CHANGELOG.md";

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
    const res = await fetch(RAW_URL);
    if (!res.ok) throw new Error("Failed to fetch");
    const text = await res.text();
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
