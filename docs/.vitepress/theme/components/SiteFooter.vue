<template>
    <!-- A small floating glass pill. Shown on the home page only. -->
    <footer v-if="frontmatter.layout === 'home'" class="site-footer">
        <div class="pill">
            <span class="brand"><img :src="withBase('/favicon.webp')" alt="" />QuickLook</span>
            <span class="divider" aria-hidden="true" />
            <span class="credit">
                © {{ year }} QL-Win<span class="by"> · Designed by
                    <a href="https://github.com/adnan-bhaldar" target="_blank" rel="noopener">Adnan Bhaldar</a></span>
            </span>
            <span class="divider" aria-hidden="true" />
            <span class="licence">GPL-3.0</span>
        </div>
        <!-- Phones only: the credit moves out of the pill so the pill stays on one line -->
        <p class="by-phone">
            Designed by
            <a href="https://github.com/adnan-bhaldar" target="_blank" rel="noopener">Adnan Bhaldar</a>
        </p>
    </footer>
</template>

<script setup lang="ts">
import { useData, withBase } from 'vitepress'

const { frontmatter } = useData()
const year = new Date().getFullYear()
</script>

<style scoped>
.site-footer {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 0 20px 44px;
    overflow: hidden;
}

/* Soft glow rising from the bottom edge */
.site-footer::before {
    content: "";
    position: absolute;
    inset: 0;
    pointer-events: none;
    background: radial-gradient(45% 110% at 50% 115%, var(--ql-glow), transparent 75%);
}

.pill {
    position: relative;
    display: inline-flex;
    align-items: center;
    gap: 18px;
    padding: 14px 24px;
    border-radius: var(--ql-r-pill);
    font-size: 14px;
    color: var(--vp-c-text-2);
    background: var(--ql-glass);
    backdrop-filter: blur(16px) saturate(150%);
    -webkit-backdrop-filter: blur(16px) saturate(150%);
    box-shadow: inset 0 0 0 1px var(--ql-edge), var(--ql-shadow);
}

.brand {
    display: inline-flex;
    align-items: center;
    gap: 9px;
    font-weight: 600;
    letter-spacing: -0.01em;
    color: var(--vp-c-text-1);
}

.brand img {
    width: 22px;
    height: 22px;
    border-radius: var(--ql-r-xs);
    box-shadow: 0 4px 12px -3px #0063af;
}

.divider {
    width: 1px;
    height: 18px;
    background: var(--ql-line);
}

.by-phone {
    display: none;
}

.credit a,
.by-phone a {
    color: var(--vp-c-text-1);
    text-decoration: underline;
    text-decoration-color: var(--ql-line);
    text-underline-offset: 4px;
    transition: color 0.2s, text-decoration-color 0.2s;
}

.credit a:hover,
.by-phone a:hover {
    color: var(--vp-c-brand-1);
    text-decoration-color: currentColor;
}

/* Phones: one slim pill on a single line, with the credit as a small line underneath */
@media (max-width: 700px) {
    .site-footer {
        padding-bottom: 32px;
    }

    .pill {
        width: 100%;
        max-width: 420px;
        height: 46px;
        justify-content: space-between;
        gap: 8px;
        padding: 0 16px;
        font-size: 12.5px;
        white-space: nowrap;
    }

    .brand {
        gap: 7px;
        font-size: 13.5px;
    }

    .brand img {
        width: 20px;
        height: 20px;
    }

    .divider,
    .credit .by {
        display: none;
    }

    .licence {
        color: var(--vp-c-text-3);
    }

    .by-phone {
        position: relative;
        display: block;
        margin: 14px 0 0;
        font-size: 12px;
        color: var(--vp-c-text-3);
    }

    .by-phone a {
        color: var(--vp-c-text-2);
        white-space: nowrap;
    }
}
</style>
