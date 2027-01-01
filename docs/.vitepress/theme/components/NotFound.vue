<template>
    <main class="nf">
        <div class="big" aria-hidden="true">404</div>

        <div class="msg">
            <h1>{{ t('nf.heading') }}</h1>
            <p>
                {{ t('nf.before') }}<code>{{ shownPath }}</code>{{ t('nf.after') }}
            </p>
        </div>

        <!-- A small command palette: type to filter, arrows to move, Enter to open -->
        <div class="pal" role="search">
            <label class="field">
                <Search :size="20" :stroke-width="1.8" aria-hidden="true" />
                <input ref="input" v-model="query" type="text" :placeholder="t('nf.placeholder')" autocomplete="off"
                    spellcheck="false" role="combobox" :aria-label="t('nf.label')" aria-expanded="true"
                    aria-controls="nf-results" :aria-activedescendant="results.length ? 'nf-r-' + active : undefined"
                    @keydown="onInputKey" />
                <kbd aria-hidden="true">Esc</kbd>
            </label>

            <ul v-if="results.length" id="nf-results" class="res" :class="{ intro }" :style="{ '--i': active }"
                role="listbox">
                <!-- One highlight that glides between rows instead of jumping -->
                <span class="hl" aria-hidden="true" />
                <li v-for="(r, i) in results" :id="'nf-r-' + i" :key="r.path" :style="{ '--n': i }" role="option"
                    :aria-selected="i === active">
                    <a class="r" :class="{ sel: i === active }" :href="withBase(r.path)" tabindex="-1"
                        @mousemove="active = i">
                        <span class="ic">
                            <component :is="r.icon" :size="18" :stroke-width="1.8" />
                        </span>
                        <span class="t">
                            <b>{{ t(`nf.${r.id}.title`) }}</b>
                            <span>{{ t(`nf.${r.id}.note`) }}</span>
                        </span>
                        <em v-if="i === 0 && closest" class="tag">{{ t('nf.closest') }}</em>
                        <kbd v-if="i === active" aria-hidden="true">
                            <CornerDownLeft :size="12" :stroke-width="2.2" />
                        </kbd>
                    </a>
                </li>
            </ul>
            <p v-else class="none">{{ t('nf.none', { query }) }}</p>

            <div class="foot" aria-hidden="true">
                <i><kbd>↑</kbd><kbd>↓</kbd> {{ t('nf.move') }}</i>
                <i><kbd>
                        <CornerDownLeft :size="12" :stroke-width="2.2" />
                    </kbd> {{ t('nf.open') }}</i>
                <i><kbd>Esc</kbd> {{ t('nf.back') }}</i>
            </div>
        </div>
    </main>
</template>

<script setup lang="ts">
import {
    BookOpen,
    CornerDownLeft,
    Download,
    FileSearch,
    History,
    House,
    LayoutGrid,
    Puzzle,
    Search,
    Wrench,
} from '@lucide/vue'
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter, withBase } from 'vitepress'
import { useT } from '../composables/useT'

const { t, homePath } = useT()
const route = useRoute()
const router = useRouter()
const input = ref<HTMLInputElement | null>(null)
const query = ref('')
const active = ref(0)
const intro = ref(true) // rows slide in once on arrival, not on every keystroke

// The address that was not found, shown as plain text
const shownPath = computed(() => {
    try {
        return decodeURIComponent(route.path)
    } catch {
        return route.path
    }
})

// `id` is the name of the text in the locales files (nf.<id>.title and nf.<id>.note).
// The links stay English because the documentation is English only; Home goes to this language's home page.
const pages = [
    { id: 'home', title: 'Home', note: 'Back to the start', path: homePath(), icon: House },
    { id: 'installation', title: 'Installation', note: 'Download and set up QuickLook', path: '/guide/installation', icon: Download },
    { id: 'introduction', title: 'Introduction', note: 'What QuickLook is', path: '/guide/introduction', icon: BookOpen },
    { id: 'quickstart', title: 'Quick Start', note: 'Your first preview in a minute', path: '/guide/quick-start', icon: BookOpen },
    { id: 'overview', title: 'Features overview', note: 'Everything it can preview', path: '/features/overview', icon: LayoutGrid },
    { id: 'plugins', title: 'Plugins', note: 'Add support for more file types', path: '/features/plugins', icon: Puzzle },
    { id: 'filesupport', title: 'File support', note: '300+ supported formats', path: '/features/file-support', icon: FileSearch },
    { id: 'changelog', title: 'Changelog', note: 'What changed in each release', path: '/resources/changelog', icon: History },
    { id: 'requirements', title: 'System requirements', note: 'What your PC needs', path: '/resources/requirements', icon: Wrench },
    { id: 'troubleshooting', title: 'Troubleshooting', note: 'Fix common problems', path: '/resources/troubleshooting', icon: Wrench },
]

const words = (s: string) => s.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean)

// With nothing typed, pages whose name shares a word with the missing address come first
// (/features/plugin -> Plugins). Otherwise Home stays on top.
const missingWords = computed(() => words(shownPath.value))
const scoreOf = (p: (typeof pages)[number]) =>
    words(p.title + ' ' + p.path).filter((w) => missingWords.value.some((m) => m.startsWith(w) || w.startsWith(m))).length

const closest = computed(() => !query.value.trim() && scoreOf(ranked.value[0]) > 0)
const ranked = computed(() => [...pages].sort((a, b) => scoreOf(b) - scoreOf(a)))

const results = computed(() => {
    const q = query.value.trim().toLowerCase()
    if (q) {
        return pages
            .filter((p) => (t(`nf.${p.id}.title`) + ' ' + t(`nf.${p.id}.note`) + ' ' + p.title).toLowerCase().includes(q))
            .slice(0, 5)
    }
    const best = ranked.value[0]
    const rest = pages.filter((p) => p !== best)
    return (scoreOf(best) > 0 ? [best, ...rest] : pages).slice(0, 4)
})

watch(query, () => (active.value = 0))

function open(path: string) {
    router.go(withBase(path))
}

function onInputKey(e: KeyboardEvent) {
    const n = results.value.length
    if (e.key === 'ArrowDown' && n) {
        e.preventDefault()
        active.value = (active.value + 1) % n
    } else if (e.key === 'ArrowUp' && n) {
        e.preventDefault()
        active.value = (active.value - 1 + n) % n
    } else if (e.key === 'Enter' && n) {
        e.preventDefault()
        open(results.value[active.value].path)
    } else if (e.key === 'Escape' && query.value) {
        // first Esc clears the text; a second one (below) goes home
        e.stopPropagation()
        query.value = ''
    }
}

// Esc goes home, like closing a preview in QuickLook. It stays out of the way
// while the site search box is open, because Esc closes that first.
function onKey(e: KeyboardEvent) {
    if (e.key !== 'Escape' || e.ctrlKey || e.metaKey || e.altKey) return
    if (document.querySelector('.VPLocalSearchBox')) return
    if (query.value) return
    open(homePath())
}

onMounted(async () => {
    window.addEventListener('keydown', onKey)
    setTimeout(() => (intro.value = false), 1600)
    // Phones: focusing would pop the keyboard before the visitor has read anything
    if (window.matchMedia('(hover: hover)').matches) {
        await nextTick()
        input.value?.focus({ preventScroll: true })
    }
})
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
</script>

<style scoped>
.nf {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    min-height: calc(100dvh - 40px);
    padding: calc(var(--vp-nav-height) + 54px) 20px 72px;
    overflow-x: clip;
}

/* The big number sits behind everything and fades out downwards */
.big {
    position: absolute;
    top: calc(var(--vp-nav-height) + 6px);
    left: 0;
    right: 0;
    text-align: center;
    font-size: clamp(11rem, 36vw, 27rem);
    font-weight: 700;
    line-height: 1;
    letter-spacing: -0.07em;
    pointer-events: none;
    user-select: none;
    background: linear-gradient(180deg,
            color-mix(in srgb, var(--vp-c-text-1) 15%, transparent) 0%,
            color-mix(in srgb, var(--vp-c-text-1) 4%, transparent) 55%,
            transparent 88%);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
    animation: nf-fade 1.2s var(--ql-ease) both;
}

.msg {
    position: relative;
    text-align: center;
}

.msg h1 {
    margin: 0;
    border: 0;
    padding: 0;
    font-size: clamp(2rem, 6vw, 2.75rem);
    font-weight: 600;
    line-height: 1.1;
    letter-spacing: -0.04em;
    background: var(--ql-title);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
    padding-bottom: 4px;
    animation: nf-up 0.7s var(--ql-ease) 0.05s both;
}

.msg p {
    margin: 12px 0 0;
    color: var(--vp-c-text-2);
    font-size: 17px;
    line-height: 1.6;
    animation: nf-up 0.7s var(--ql-ease) 0.12s both;
}

.msg code {
    padding: 3px 9px;
    border-radius: var(--ql-r-xs);
    background: var(--ql-chip);
    box-shadow: inset 0 0 0 1px var(--ql-line);
    color: var(--vp-c-text-1);
    font-size: 13.5px;
    word-break: break-all;
}

.pal {
    position: relative;
    width: min(660px, 100%);
    margin-top: 44px;
    padding: 14px;
    border-radius: var(--ql-r-xl);
    background: var(--ql-glass);
    --ql-blur: blur(40px) saturate(170%);
    -webkit-backdrop-filter: var(--ql-blur);
    backdrop-filter: var(--ql-blur);
    box-shadow: inset 0 0 0 1px var(--ql-edge), inset 0 1px var(--ql-highlight), var(--ql-shadow), 0 0 140px -50px var(--ql-glow);
    animation: nf-pop 0.8s var(--ql-ease) 0.2s both;
}

/* A fine bright line along the top edge, like light catching the glass */
.pal::before {
    content: '';
    position: absolute;
    top: 0;
    left: 12%;
    right: 12%;
    height: 1px;
    pointer-events: none;
    background: linear-gradient(90deg, transparent, var(--ql-edge) 30%, var(--ql-edge) 70%, transparent);
}

@keyframes nf-fade {
    from {
        opacity: 0;
    }
}

@keyframes nf-up {
    from {
        opacity: 0;
        transform: translateY(14px);
    }
}

@keyframes nf-pop {
    from {
        opacity: 0;
        transform: translateY(26px) scale(0.97);
        filter: blur(6px);
    }
}

.field {
    display: flex;
    align-items: center;
    gap: 12px;
    height: 56px;
    padding: 0 16px;
    border-radius: var(--ql-r-lg);
    background: var(--ql-chip);
    box-shadow: inset 0 0 0 1px var(--vp-c-brand-1), 0 0 0 4px var(--vp-c-brand-soft);
    color: var(--vp-c-brand-1);
    cursor: text;
}

.field input {
    flex: 1;
    min-width: 0;
    height: 100%;
    border: 0;
    outline: 0;
    background: transparent;
    color: var(--vp-c-text-1);
    font: inherit;
    font-size: 17px;
}

.field input::placeholder {
    color: var(--vp-c-text-3);
}

kbd {
    display: inline-grid;
    place-items: center;
    min-width: 24px;
    padding: 3px 8px;
    border-radius: var(--ql-r-xs);
    background: var(--ql-key);
    color: var(--vp-c-text-1);
    font-family: var(--vp-font-family-mono);
    font-size: 12px;
    box-shadow: inset 0 1px var(--ql-edge), inset 0 0 0 1px var(--ql-line), 0 2px 0 rgba(0, 20, 50, 0.2);
}

.res {
    display: grid;
    gap: 3px;
    margin: 12px 0 0;
    padding: 0;
    list-style: none;
}

.res li {
    margin: 0;
}

.r {
    position: relative;
    display: flex;
    align-items: center;
    gap: 14px;
    height: 62px;
    padding: 0 14px;
    border-radius: var(--ql-r-md);
    color: var(--vp-c-text-1);
    text-decoration: none;
    transition: background-color 0.2s var(--ql-ease), box-shadow 0.2s var(--ql-ease);
}

/* The highlight is one element that slides to the active row (rows are all 62px + 3px gap) */
.res {
    position: relative;
}

.hl {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 62px;
    border-radius: var(--ql-r-md);
    pointer-events: none;
    background: linear-gradient(90deg, var(--vp-c-brand-soft), transparent 88%);
    box-shadow: inset 0 0 0 1px var(--vp-c-brand-soft), inset 3px 0 var(--vp-c-brand-1);
    transform: translateY(calc(var(--i, 0) * 65px));
    transition: transform 0.4s var(--ql-spring);
}

.res.intro li {
    animation: nf-up 0.6s var(--ql-ease) calc(0.45s + var(--n) * 70ms) both;
}

.tag {
    margin-left: auto;
    padding: 3px 10px;
    border-radius: var(--ql-r-pill);
    background: var(--vp-c-brand-soft);
    color: var(--vp-c-brand-1);
    font-size: 12px;
    font-style: normal;
    font-weight: 500;
}

.r .tag+kbd {
    margin-left: 0;
}

.ic {
    display: grid;
    flex-shrink: 0;
    place-items: center;
    width: 38px;
    height: 38px;
    border-radius: var(--ql-r-sm);
    background: var(--ql-chip);
    box-shadow: inset 0 0 0 1px var(--ql-line);
    color: var(--vp-c-brand-1);
}

.r.sel .ic {
    color: #fff;
    background: linear-gradient(160deg, #2b95e8, #005494);
    box-shadow: inset 0 1px rgba(255, 255, 255, 0.35), 0 10px 20px -10px #0063af;
}

.ic {
    transition: background 0.3s var(--ql-ease), color 0.3s var(--ql-ease), box-shadow 0.3s var(--ql-ease);
}

.t {
    display: grid;
    min-width: 0;
}

.t b {
    font-size: 15.5px;
    font-weight: 600;
}

.t span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    color: var(--vp-c-text-3);
    font-size: 13.5px;
}

.r kbd {
    margin-left: auto;
}

.none {
    margin: 0;
    padding: 26px 12px 14px;
    text-align: center;
    color: var(--vp-c-text-2);
    font-size: 15px;
}

.foot {
    display: flex;
    flex-wrap: wrap;
    gap: 8px 18px;
    margin-top: 10px;
    padding: 14px 8px 4px;
    border-top: 1px solid var(--ql-line);
    color: var(--vp-c-text-3);
    font-size: 12.5px;
}

.foot i {
    display: flex;
    align-items: center;
    gap: 6px;
    font-style: normal;
}

.field:focus-within {
    box-shadow: inset 0 0 0 1px var(--vp-c-brand-1), 0 0 0 4px var(--vp-c-brand-soft);
}

/* Phones have no arrow keys or Esc, so the key row is hidden there */
@media (hover: none) {

    .foot,
    .field kbd {
        display: none;
    }
}

@media (max-width: 480px) {
    .nf {
        padding-top: calc(var(--vp-nav-height) + 30px);
    }

    .pal {
        margin-top: 32px;
        padding: 10px;
    }

    .msg p {
        font-size: 15.5px;
    }
}
</style>
