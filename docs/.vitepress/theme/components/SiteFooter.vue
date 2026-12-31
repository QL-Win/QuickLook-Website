<template>
    <!-- A small floating glass pill. Shown on the home page only. The text comes from `footer` in config.ts. -->
    <footer v-if="frontmatter.layout === 'home'" class="site-footer">
        <div class="pill">
            <span class="brand"><img draggable="false" :src="withBase('/logo-flat.svg')" alt="" />QuickLook</span>
            <span class="divider" aria-hidden="true" />
            <span class="credit">
                {{ credit.owner }}<span v-if="credit.by" class="by"> · {{ credit.by }}
                    <a v-if="credit.link" :href="credit.link.href" target="_blank" rel="noopener"
                        :data-text="credit.link.text">{{ credit.link.text }}</a></span>
            </span>
            <span class="divider" aria-hidden="true" />
            <span class="licence">{{ licence }}</span>
        </div>
        <!-- Phones only: the credit moves out of the pill so the pill stays on one line -->
        <p v-if="credit.link" class="by-phone">
            {{ credit.by }}
            <a :href="credit.link.href" target="_blank" rel="noopener"
                :data-text="credit.link.text">{{ credit.link.text }}</a>
        </p>
    </footer>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'

const { frontmatter, theme } = useData()

// One source of truth: `footer.message` and `footer.copyright` in config.ts.
// The copyright is a small HTML string ("© 2026 QL-Win · Designed by <a href="…">Name</a>"),
// so it is split into plain text parts here and the link is rebuilt as a real <a> (no v-html needed).
const strip = (html: string) => html.replace(/<[^>]*>/g, '').trim()

const credit = computed(() => {
    const raw: string = theme.value.footer?.copyright ?? ''
    const m = raw.match(/^(.*?)<a\s[^>]*href="([^"]+)"[^>]*>(.*?)<\/a>/s)
    const text = strip(m ? m[1] : raw)
    const [owner, by] = text.split('·').map((part) => part.trim())
    return {
        owner,
        by: by ?? '',
        link: m ? { href: m[2], text: strip(m[3]) } : null,
    }
})

// "Released under the GPL-3.0 License." -> "GPL-3.0" (falls back to the whole message)
const licence = computed(() => {
    const msg: string = theme.value.footer?.message ?? ''
    return msg.match(/[A-Za-z]+-\d+(?:\.\d+)?/)?.[0] ?? msg
})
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

/* The "Designed by" name: no underline, a bold name that fades into a flowing gradient on hover.
   A gradient can't be transitioned from a plain colour, so the gradient lives on a copy of the
   text (::after, read from data-text) that fades in while the real text fades out.
   Colours: --ql-flow-1/2/3 in custom.css. */
.credit a,
.by-phone a {
    position: relative;
    display: inline-block;
    color: var(--vp-c-text-1);
    font-weight: 600;
    text-decoration: none;
    transition: color 0.45s ease;
}

.credit a::after,
.by-phone a::after {
    content: attr(data-text) / "";
    /* the "/ ''" keeps screen readers from reading the name twice */
    position: absolute;
    left: 0;
    top: 0;
    white-space: nowrap;
    pointer-events: none;
    background: linear-gradient(90deg, var(--ql-flow-1), var(--ql-flow-2) 20%, var(--ql-flow-3) 45%, var(--ql-flow-2) 70%, var(--ql-flow-1)) 0 0 / 200% 100%;
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
    filter: drop-shadow(0 0 10px color-mix(in srgb, var(--ql-flow-2) 40%, transparent));
    opacity: 0;
    transition: opacity 0.45s ease;
}

/* Touch screens have no hover, so a tap just turns the name blue */
.credit a:active,
.by-phone a:active {
    color: var(--vp-c-brand-1);
}

@media (hover: hover) {

    .credit a:hover,
    .credit a:focus-visible,
    .by-phone a:hover,
    .by-phone a:focus-visible {
        color: transparent;
    }

    .credit a:hover::after,
    .credit a:focus-visible::after,
    .by-phone a:hover::after,
    .by-phone a:focus-visible::after {
        opacity: 1;
    }

    /* Only move the colours when the visitor allows motion; otherwise it stays a still gradient.
     The animation is paused (not removed) on mouse-out, so the gradient fades out where it was instead of snapping back. */
    @media (prefers-reduced-motion: no-preference) {

        .credit a::after,
        .by-phone a::after {
            animation: ql-flow 2.4s linear infinite paused;
        }

        .credit a:hover::after,
        .credit a:focus-visible::after,
        .by-phone a:hover::after,
        .by-phone a:focus-visible::after {
            animation-play-state: running;
        }
    }
}

@keyframes ql-flow {
    to {
        background-position: -200% 0;
    }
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
