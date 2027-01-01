<template>
    <!-- Desktop: a globe button in the nav bar that opens a small list of languages.
       Phone: the languages are a row of buttons inside the hamburger menu (variant="screen"). -->
    <div v-if="variant === 'bar'" ref="root" class="ql-lang">
        <button class="ql-lang-btn" type="button" :class="{ open }" :aria-label="t('lang.label')" aria-haspopup="menu"
            :aria-expanded="open" @click="open = !open">
            <Globe :size="19" :stroke-width="1.8" aria-hidden="true" />
        </button>
        <Transition name="ql-lang-pop">
            <ul v-if="open" class="ql-lang-menu" role="menu">
                <li v-for="l in languages" :key="l.index" role="none">
                    <!-- Real links: they work without JavaScript and Google can follow them -->
                    <a :href="withBase(l.link)" :lang="l.lang" :hreflang="l.lang" role="menuitem" class="ql-lang-item"
                        :class="{ on: l.index === localeIndex }"
                        :aria-current="l.index === localeIndex ? 'true' : undefined" @click="open = false">
                        {{ l.label }}
                        <Check v-if="l.index === localeIndex" :size="16" :stroke-width="2.4" aria-hidden="true" />
                    </a>
                </li>
            </ul>
        </Transition>
    </div>

    <div v-else class="ql-lang-screen" role="group" :aria-label="t('lang.label')">
        <Globe :size="18" :stroke-width="1.8" aria-hidden="true" />
        <a v-for="l in languages" :key="l.index" :href="withBase(l.link)" :lang="l.lang" :hreflang="l.lang"
            class="ql-lang-chip" :class="{ on: l.index === localeIndex }"
            :aria-current="l.index === localeIndex ? 'true' : undefined">{{ l.label }}</a>
    </div>
</template>

<script setup lang="ts">
import { Check, Globe } from '@lucide/vue'
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useData, withBase } from 'vitepress'
import { useT } from '../composables/useT'

defineProps<{ variant: 'bar' | 'screen' }>()

const { site, localeIndex, page } = useData()
const { t } = useT()

// The languages come from `locales` in config.ts: English ('root'), zh, ja.
// Each one links to that language's home page (only the home page is translated).
const languages = computed(() =>
    Object.entries(site.value.locales).map(([index, l]) => ({
        index,
        label: l.label,
        lang: l.lang ?? index,
        link: l.link ?? '/',
    })),
)

const open = ref(false)
const root = ref<HTMLElement | null>(null)

function onOutsideClick(e: MouseEvent) {
    if (open.value && root.value && !root.value.contains(e.target as Node)) open.value = false
}
function onEscape(e: KeyboardEvent) {
    if (e.key === 'Escape' && open.value) {
        open.value = false
        root.value?.querySelector<HTMLElement>('.ql-lang-btn')?.focus()
    }
}

// Close after moving to another page
watch(() => page.value.relativePath, () => (open.value = false))

onMounted(() => {
    document.addEventListener('click', onOutsideClick)
    document.addEventListener('keydown', onEscape)
})
onBeforeUnmount(() => {
    document.removeEventListener('click', onOutsideClick)
    document.removeEventListener('keydown', onEscape)
})
</script>

<style>
/* ── Desktop: globe button, in the slot where the GitHub icon used to be ── */
.ql-lang {
    position: relative;
    display: none;
    align-items: center;
}

@media (min-width: 768px) {
    .VPNav .content-body>.ql-lang {
        display: flex;
        order: 6;
    }
}

/* The thin divider before it, like the one between the GitHub menu and the theme switch */
.ql-lang::before {
    content: "";
    width: 1px;
    height: 24px;
    margin: 0 12px 0 8px;
    background: var(--vp-c-divider);
}

.ql-lang-btn {
    display: grid;
    place-items: center;
    width: 36px;
    height: 36px;
    border-radius: 50%;
    border: 0;
    background: transparent;
    color: var(--vp-c-text-2);
    cursor: pointer;
    transition: background-color 0.3s var(--ql-ease), color 0.3s var(--ql-ease), scale 0.4s var(--ql-spring);
}

.ql-lang-btn:hover,
.ql-lang-btn.open {
    background: var(--vp-c-brand-soft);
    color: var(--vp-c-brand-1);
}

.ql-lang-btn:active {
    scale: 0.94;
}

.ql-lang-menu {
    position: absolute;
    right: -8px;
    top: calc(100% + 14px);
    z-index: 200;
    min-width: 176px;
    margin: 0;
    padding: 6px;
    list-style: none;
    border-radius: 16px;
    background: var(--vp-c-bg-elv);
    box-shadow: inset 0 0 0 1px var(--ql-line), 0 28px 56px -18px rgba(0, 10, 40, 0.6);
}

.ql-lang-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    padding: 9px 14px;
    border-radius: 11px;
    font-size: 14px;
    font-weight: 600;
    line-height: 1.25;
    white-space: nowrap;
    color: var(--vp-c-text-1);
    text-decoration: none;
    transition: background-color 0.3s var(--ql-ease), color 0.3s var(--ql-ease);
}

.ql-lang-item:hover {
    background: var(--ql-hover);
}

.ql-lang-item.on {
    background: var(--vp-c-brand-soft);
    color: var(--vp-c-brand-1);
}

.ql-lang-pop-enter-active,
.ql-lang-pop-leave-active {
    transition: opacity 0.18s ease, transform 0.22s var(--ql-ease);
    transform-origin: top right;
}

.ql-lang-pop-enter-from,
.ql-lang-pop-leave-to {
    opacity: 0;
    transform: translateY(-6px) scale(0.97);
}

/* ── Phone: inside the hamburger menu ── */
.ql-lang-screen {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 10px;
    padding: 10px 16px;
    border-radius: var(--ql-r-md);
    background: var(--ql-chip);
    box-shadow: inset 0 0 0 1px var(--ql-line);
    color: var(--vp-c-text-2);
}

.ql-lang-chip {
    padding: 8px 14px;
    border-radius: 999px;
    font-size: 15px;
    font-weight: 600;
    color: var(--vp-c-text-1);
    text-decoration: none;
}

.ql-lang-chip.on {
    background: var(--vp-c-brand-soft);
    color: var(--vp-c-brand-1);
}

/* VitePress's own language menu is hidden: its links go to translated docs pages that do not exist */
.VPNavBarTranslations,
.VPNavScreenTranslations,
.VPNavBarExtra .group.translations {
    display: none !important;
}
</style>
