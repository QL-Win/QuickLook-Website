<template>
  <div class="install-wrap">
    <div class="tab-bar" ref="bar">
      <!-- The blue pill that slides under the active tab -->
      <span class="tab-thumb" :class="{ ready }" :style="thumb" aria-hidden="true"></span>
      <button v-for="t in tabs" :key="t.id" @click="active = t.id" class="tab-btn" :class="{ active: active === t.id }">
        {{ t.label }}
      </button>
    </div>

    <!-- Only one panel exists at a time; the old one fades out, then the new one fades in -->
    <Transition name="panel" mode="out-in">
      <!-- Store -->
      <div v-if="active === 'store'" class="ql-card tab-panel">
        <div class="panel-head">
          <div class="panel-icon ql-icon">
            <ShoppingBag :size="26" :stroke-width="2" color="white" />
          </div>
          <div>
            <h3 class="panel-title">Microsoft Store</h3>
            <p class="panel-sub">Recommended — auto-updates included</p>
          </div>
        </div>
        <ol class="steps">
          <li v-for="(s, i) in storeSteps" :key="i">
            <span class="step-n">{{ i + 1 }}</span>
            <div>
              <strong>{{ s.t }}</strong><br /><span v-html="s.d" />
            </div>
          </li>
        </ol>
        <a href="https://www.microsoft.com/store/apps/9nv4bs3l1h4s" target="_blank" class="cta-link ql-pri">
          <ExternalLink :size="18" :stroke-width="2" />
          Open in Microsoft Store
        </a>
      </div>

      <!-- GitHub -->
      <div v-else-if="active === 'github'" class="ql-card tab-panel">
        <div class="panel-head">
          <div class="panel-icon ql-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none"
              stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path
                d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
            </svg>
          </div>
          <div>
            <h3 class="panel-title">GitHub Release</h3>
            <p class="panel-sub">
              Direct download —
              <span v-if="release">latest {{ release.tag }}</span>
              <span v-else>portable option available</span>
            </p>
          </div>
        </div>
        <ol class="steps">
          <li v-for="(s, i) in ghSteps" :key="i">
            <span class="step-n">{{ i + 1 }}</span>
            <div>
              <strong>{{ s.t }}</strong><br /><span v-html="s.d" />
            </div>
          </li>
        </ol>
        <button @click="handleDownload" :disabled="downloading || loading || downloadState === 'started'"
          class="cta-link ql-pri" :class="{ 'is-loading': downloading || loading }">
          <Download v-if="!downloading && !loading" :size="18" :stroke-width="2" />
          <LoaderCircle v-else class="spin" :size="18" :stroke-width="2" />
          {{
            downloading || loading
              ? "Fetching latest..."
              : downloadState === 'started'
                ? "Download started"
                : release
                  ? `Download ${release.tag}`
                  : "Download from GitHub"
          }}
        </button>
      </div>

      <!-- CLI -->
      <div v-else-if="active === 'cli'" class="ql-card tab-panel">
        <div class="panel-head">
          <div class="panel-icon ql-icon">
            <Terminal :size="26" :stroke-width="2" color="white" />
          </div>
          <div>
            <h3 class="panel-title">Package Managers</h3>
            <p class="panel-sub">For CLI power users</p>
          </div>
        </div>
        <div class="pm-list">
          <div v-for="pm in pms" :key="pm.n" class="pm-block">
            <p class="pm-name">{{ pm.n }}</p>
            <div class="code-wrap">
              <pre><span v-for="(line, i) in pm.code.split('\n')" :key="i" class="ln"><span class="ps">$</span><b>{{ line.split(' ')[0] }}</b> {{ line.slice(line.indexOf(' ') + 1) }}</span></pre>
              <button @click="copy(pm.code, pm.n)" class="copy-btn" :class="{ done: copied === pm.n }"
                :aria-label="copied === pm.n ? `${pm.n} command copied` : `Copy ${pm.n} command`"
                :data-tip="copied === pm.n ? 'Copied' : 'Copy'">
                <!-- The two icons sit in the same spot and cross-fade, so the button never changes size -->
                <span class="ic ic-copy">
                  <Copy :size="17" :stroke-width="1.9" />
                </span>
                <span class="ic ic-tick">
                  <Check :size="18" :stroke-width="2.6" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </Transition>

    <!-- Toast: a ring around the check empties as the toast times out. Hovering pauses it; the X closes it. -->
    <Transition name="toast">
      <div v-if="toastName" class="toast" :class="{ paused: toastPaused, failed: copyFailed }" role="status"
        @mouseenter="pauseToast" @mouseleave="resumeToast">
        <!-- The key restarts the ring when you copy again while a toast is still showing -->
        <span :key="toastKey" class="t-ring" aria-hidden="true">
          <svg viewBox="0 0 44 44">
            <circle class="trk" cx="22" cy="22" r="19" />
            <circle class="prg" cx="22" cy="22" r="19" />
          </svg>
          <span class="ck">
            <X v-if="copyFailed" :size="18" :stroke-width="3" />
            <Check v-else :size="18" :stroke-width="3" />
          </span>
        </span>
        <span class="t-txt">
          <b>{{ copyFailed ? "Couldn't copy" : 'Copied to clipboard' }}</b>
          <small>{{ copyFailed ? 'Select the command and copy it by hand' : `${toastName} command` }}</small>
        </span>
        <button class="t-x" aria-label="Dismiss" @click="closeToast">
          <X :size="14" :stroke-width="2.4" />
        </button>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { Check, Copy, Download, ExternalLink, LoaderCircle, ShoppingBag, Terminal, X } from '@lucide/vue'
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRelease } from '../composables/useRelease'
import { ghSteps, pms, storeSteps, tabs } from '../data/install'

const { release, loading, downloadState, fetchRelease, downloadLatest } = useRelease()

// The button spins while the file is being looked up and stops as soon as the download starts
const downloading = computed(() => downloadState.value === 'preparing')
const active = ref('store') // which tab is open
const copied = ref('') // name of the package manager whose command was just copied
const toastName = ref('') // e.g. "WinGet"; empty means no toast
const toastKey = ref(0) // changes on every copy so the ring restarts
const toastPaused = ref(false)
const copyFailed = ref(false) // true when the browser refused to copy

function handleDownload() {
  downloadLatest()
}

// Sliding pill: measure the active button and move one shared highlight to it.
// Animating transform/width (instead of colouring each button) is what makes the switch glide.
const bar = ref<HTMLElement | null>(null)
const thumb = ref({ width: '0px', transform: 'translateX(0)' })
const ready = ref(false) // stays false for the first paint so the pill doesn't fly in from the left

function moveThumb() {
  const el = bar.value?.querySelector<HTMLElement>('.tab-btn.active')
  if (el) thumb.value = { width: `${el.offsetWidth}px`, transform: `translateX(${el.offsetLeft}px)` }
}

watch(active, async () => { await nextTick(); moveThumb() })

onMounted(() => {
  fetchRelease()
  moveThumb()
  requestAnimationFrame(() => (ready.value = true))
  window.addEventListener('resize', moveThumb)
  document.fonts?.ready.then(moveThumb) // text width can change once the web font loads
})
onBeforeUnmount(() => window.removeEventListener('resize', moveThumb))

// The toast stays for TOAST_MS. Hovering it pauses the countdown (ring and timer together), leaving resumes it.
const TOAST_MS = 2600
let toastTimer: ReturnType<typeof setTimeout>
let toastStart = 0
let toastLeft = TOAST_MS
function startToast(ms: number) {
  clearTimeout(toastTimer)
  toastStart = Date.now()
  toastLeft = ms
  toastTimer = setTimeout(closeToast, ms)
}
function pauseToast() {
  clearTimeout(toastTimer)
  toastLeft -= Date.now() - toastStart
  toastPaused.value = true
}
function resumeToast() {
  toastPaused.value = false
  startToast(Math.max(toastLeft, 500))
}
function closeToast() {
  clearTimeout(toastTimer)
  toastPaused.value = false
  toastName.value = ''
}

// Copies a command and shows the toast. The button only turns green if the copy really worked.
let timer: ReturnType<typeof setTimeout>
async function copy(code: string, name: string) {
  try {
    await navigator.clipboard.writeText(code)
    copyFailed.value = false
  } catch {
    copyFailed.value = true // blocked by the browser, or no clipboard support
  }
  copied.value = copyFailed.value ? '' : name
  toastName.value = name.replace(/^[^\p{L}]+/u, '') // drop the emoji from the label
  toastKey.value++
  toastPaused.value = false
  startToast(TOAST_MS)
  clearTimeout(timer)
  timer = setTimeout(() => (copied.value = ''), 2200)
}
onBeforeUnmount(() => {
  clearTimeout(timer)
  clearTimeout(toastTimer)
})
</script>

<style scoped>
.install-wrap {
  margin: 1.25rem 0;
}

.tab-bar {
  position: relative;
  display: inline-flex;
  flex-wrap: wrap;
  gap: 4px;
  padding: 5px;
  border-radius: var(--ql-r-pill);
  background: var(--ql-chip);
  box-shadow: inset 0 0 0 1px var(--ql-line);
  margin-bottom: 14px;
}

/* On phones the tabs stay on one line and scroll sideways instead of wrapping */
@media (max-width: 640px) {
  .tab-bar {
    display: flex;
    flex-wrap: nowrap;
    overflow-x: auto;
    scrollbar-width: none;
  }

  .tab-bar::-webkit-scrollbar {
    display: none;
  }

  .tab-bar .tab-btn {
    white-space: nowrap;
    flex-shrink: 0;
    padding: 7px 13px;
    font-size: 13px;
  }
}

.tab-btn {
  position: relative;
  z-index: 1;
  padding: 7px 18px;
  border-radius: var(--ql-r-pill);
  font-size: 14px;
  font-weight: 500;
  color: var(--vp-c-text-2);
  cursor: pointer;
  transition: color 0.3s var(--ql-ease);
}

.tab-btn.active {
  color: #fff;
}

.tab-thumb {
  position: absolute;
  z-index: 0;
  top: 5px;
  bottom: 5px;
  left: 0;
  border-radius: var(--ql-r-pill);
  background: #0063af;
  box-shadow: 0 4px 14px -4px rgba(0, 99, 175, 0.7);
}

.tab-thumb.ready {
  transition: transform 0.45s cubic-bezier(0.34, 1.2, 0.5, 1), width 0.45s var(--ql-ease);
}

@media (prefers-reduced-motion: reduce) {
  .tab-thumb.ready {
    transition: none;
  }
}

.tab-panel {
  padding: 28px;
}

.panel-enter-active {
  transition: opacity 0.28s var(--ql-ease), transform 0.28s var(--ql-ease);
}

.panel-leave-active {
  transition: opacity 0.14s ease, transform 0.14s ease;
}

.panel-enter-from {
  opacity: 0;
  transform: translateY(10px);
}

.panel-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}

.panel-head {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 22px;
}

.panel-icon {
  width: 48px;
  height: 48px;
  border-radius: var(--ql-r-md);
}

.vp-doc .panel-title {
  font-size: 18px;
  font-weight: 600;
  margin: 0;
}

.vp-doc .panel-sub {
  font-size: 13px;
  margin: 0;
  color: var(--vp-c-text-3);
  line-height: 1.5;
}

.vp-doc .steps {
  list-style: none;
  padding: 0;
  margin: 0 0 22px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.vp-doc .steps li {
  display: flex;
  gap: 14px;
  align-items: flex-start;
  font-size: 14.5px;
  line-height: 1.6;
  margin: 0;
}

.step-n {
  width: 30px;
  height: 30px;
  flex-shrink: 0;
  border-radius: var(--ql-r-sm);
  display: grid;
  place-items: center;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-weight: 600;
  font-size: 13px;
}

.cta-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 11px 24px;
  border-radius: var(--ql-r-pill);
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: transform 0.25s var(--ql-ease);
}

.vp-doc a.cta-link:hover {
  text-decoration: none;
}

.cta-link:hover {
  transform: translateY(-2px);
}

.cta-link:disabled {
  opacity: 0.75;
  cursor: wait;
  transform: none;
}

/* While the latest version is being fetched: a band of light sweeps across the button */
.cta-link.is-loading {
  position: relative;
  overflow: hidden;
}

.cta-link.is-loading::after {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: linear-gradient(100deg, transparent 30%, rgba(255, 255, 255, 0.3) 50%, transparent 70%);
  transform: translateX(-100%);
}

@media (prefers-reduced-motion: no-preference) {
  .cta-link.is-loading::after {
    animation: cta-sweep 1.3s ease-in-out infinite;
  }
}

@keyframes cta-sweep {
  to {
    transform: translateX(100%);
  }
}

.pm-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.vp-doc .pm-name {
  font-size: 13px;
  margin: 0 0 6px;
}

.code-wrap {
  position: relative;
  border-radius: var(--ql-r-md);
  padding: 15px 66px 15px 18px;
  background: #eef3fa;
  color: #1b2b44;
  box-shadow: inset 0 0 0 1px rgba(0, 60, 130, 0.12);
  transition: box-shadow 0.25s var(--ql-ease), background-color 0.25s var(--ql-ease);
}

.code-wrap:hover {
  box-shadow: inset 0 0 0 1px rgba(0, 99, 175, 0.45), 0 6px 22px -10px rgba(0, 99, 175, 0.5);
}

html.dark .code-wrap {
  background: #0a1424;
  color: #cfe3f7;
  box-shadow: inset 0 0 0 1px rgba(160, 190, 235, 0.14);
}

html.dark .code-wrap:hover {
  box-shadow: inset 0 0 0 1px rgba(90, 160, 255, 0.45), 0 6px 22px -10px rgba(40, 120, 255, 0.55);
}

.vp-doc .code-wrap pre {
  margin: 0;
  padding: 0;
  background: transparent;
  color: inherit;
  font-size: 13px;
  line-height: 1.75;
  white-space: pre-wrap;
}

.ln {
  display: block;
}

.ln b {
  font-weight: 600;
  color: #0063af;
}

html.dark .ln b {
  color: #6db3ff;
}

.ps {
  margin-right: 10px;
  opacity: 0.4;
  user-select: none;
}

/* Copy button: an icon-only glass key. A small tooltip says "Copy" on hover and "Copied" after a click.
   It is centred vertically in the code box, so it looks balanced for one line and for two. */
.copy-btn {
  position: absolute;
  top: 0;
  bottom: 0;
  right: 11px;
  margin: auto 0;
  width: 38px;
  height: 38px;
  display: grid;
  place-items: center;
  border-radius: var(--ql-r-sm);
  cursor: pointer;
  color: #0b4f8a;
  background: linear-gradient(180deg, rgba(0, 120, 212, 0.22), rgba(0, 99, 175, 0.08));
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.7), inset 0 0 0 1px rgba(0, 99, 175, 0.28), 0 4px 12px -6px rgba(0, 99, 175, 0.55);
  transition: background 0.25s var(--ql-ease), color 0.25s var(--ql-ease), box-shadow 0.25s var(--ql-ease), transform 0.2s var(--ql-ease);
}

.copy-btn:hover {
  color: #fff;
  background: linear-gradient(180deg, #2f8fe6, #0063af);
  transform: translateY(-1px);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.35), inset 0 0 0 1px rgba(0, 70, 140, 0.5), 0 8px 20px -6px rgba(0, 99, 175, 0.75);
}

.copy-btn:active {
  transform: translateY(0) scale(0.92);
}

.copy-btn:focus-visible {
  outline: 2px solid #3b8cff;
  outline-offset: 2px;
}

html.dark .copy-btn {
  color: #cfe3ff;
  background: linear-gradient(180deg, rgba(90, 160, 255, 0.28), rgba(60, 120, 230, 0.1));
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.22), inset 0 0 0 1px rgba(130, 180, 255, 0.35), 0 6px 18px -8px rgba(40, 120, 255, 0.8);
}

html.dark .copy-btn:hover {
  color: #fff;
  background: linear-gradient(180deg, #4a9bff, #1f64d6);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.35), inset 0 0 0 1px rgba(160, 205, 255, 0.55), 0 8px 24px -6px rgba(50, 130, 255, 0.95);
}

/* Tooltip above the button (hover or keyboard focus; always shown right after copying) */
.copy-btn::after {
  content: attr(data-tip);
  position: absolute;
  bottom: calc(100% + 8px);
  right: 0;
  padding: 4px 10px;
  border-radius: var(--ql-r-xs);
  font-size: 12px;
  font-weight: 600;
  line-height: 1.3;
  white-space: nowrap;
  pointer-events: none;
  color: #fff;
  background: #12294a;
  box-shadow: 0 6px 16px -6px rgba(0, 20, 60, 0.6);
  opacity: 0;
  transform: translateY(4px);
  transition: opacity 0.18s, transform 0.2s var(--ql-ease);
}

html.dark .copy-btn::after {
  background: #e8f1ff;
  color: #0a1a33;
}

.copy-btn:hover::after,
.copy-btn:focus-visible::after,
.copy-btn.done::after {
  opacity: 1;
  transform: translateY(0);
}

@media (hover: none) {
  .copy-btn:hover::after {
    opacity: 0;
  }

  .copy-btn.done:hover::after {
    opacity: 1;
  }
}

.ic {
  display: grid;
  grid-area: 1 / 1;
}

.ic-tick {
  opacity: 0;
  transform: scale(0.5);
}

.ic-copy,
.ic-tick {
  transition: opacity 0.2s, transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.copy-btn .ic {
  grid-area: 1 / 1;
}

.copy-btn:hover .ic-copy {
  transform: scale(1.08);
}

/* After copying: turns green and a ring ripples out once */
.copy-btn.done,
.copy-btn.done:hover {
  color: #14693a;
  background: linear-gradient(180deg, rgba(34, 197, 94, 0.3), rgba(34, 197, 94, 0.1));
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.6), inset 0 0 0 1px rgba(34, 197, 94, 0.5), 0 4px 14px -6px rgba(34, 197, 94, 0.7);
  transform: none;
}

html.dark .copy-btn.done,
html.dark .copy-btn.done:hover {
  color: #7df0a5;
  background: linear-gradient(180deg, rgba(34, 197, 94, 0.3), rgba(34, 197, 94, 0.1));
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.2), inset 0 0 0 1px rgba(74, 222, 128, 0.5), 0 6px 18px -8px rgba(34, 197, 94, 0.8);
}

.copy-btn.done {
  animation: copy-ring 0.7s var(--ql-ease);
}

@keyframes copy-ring {
  from {
    box-shadow: 0 0 0 0 rgba(34, 197, 94, 0.55), inset 0 0 0 1px rgba(34, 197, 94, 0.5);
  }

  to {
    box-shadow: 0 0 0 12px rgba(34, 197, 94, 0), inset 0 0 0 1px rgba(34, 197, 94, 0.5);
  }
}

.copy-btn.done .ic-copy {
  opacity: 0;
  transform: scale(0.5);
}

.copy-btn.done .ic-tick {
  opacity: 1;
  transform: scale(1);
}

@media (prefers-reduced-motion: reduce) {
  .copy-btn.done {
    animation: none;
  }
}

@media (max-width: 520px) {
  .code-wrap {
    padding-right: 18px;
    padding-bottom: 56px;
  }

  .copy-btn {
    top: auto;
    bottom: 10px;
    margin: 0;
  }

  .copy-btn::after {
    bottom: 50%;
    right: calc(100% + 8px);
    margin-bottom: -12px;
    transform: translateX(4px);
  }

  .copy-btn:hover::after,
  .copy-btn:focus-visible::after,
  .copy-btn.done::after {
    transform: translateX(0);
  }
}

/* Toast: bottom-right on desktop, bottom-centre on phones. Frosted glass card with a ring that empties as it times out */
.toast {
  --ql-blur: blur(24px) saturate(180%);
  position: fixed;
  right: 28px;
  bottom: 28px;
  z-index: 999;
  display: flex;
  align-items: center;
  gap: 13px;
  padding: 12px 12px 12px 12px;
  min-width: 300px;
  max-width: calc(100vw - 32px);
  border-radius: var(--ql-r-lg);
  color: #12294a;
  background: color-mix(in srgb, #fff 80%, transparent);
  -webkit-backdrop-filter: var(--ql-blur);
  backdrop-filter: var(--ql-blur);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.85), inset 0 0 0 1px rgba(0, 99, 175, 0.18), 0 18px 40px -12px rgba(0, 60, 130, 0.4), 0 0 34px -10px rgba(34, 197, 94, 0.4);
}

html.dark .toast {
  color: #e8f1ff;
  background: color-mix(in srgb, #0d1b33 80%, transparent);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.1), inset 0 0 0 1px rgba(130, 180, 255, 0.25), 0 18px 44px -12px rgba(0, 0, 0, 0.8), 0 0 38px -8px rgba(34, 197, 94, 0.35);
}

.t-ring {
  position: relative;
  flex-shrink: 0;
  width: 44px;
  height: 44px;
  animation: t-pop 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) both;
}

.t-ring>svg {
  width: 100%;
  height: 100%;
  transform: rotate(-90deg);
}

.trk {
  fill: none;
  stroke: currentColor;
  stroke-width: 3;
  opacity: 0.12;
}

.prg {
  fill: none;
  stroke: #22c55e;
  stroke-width: 3;
  stroke-linecap: round;
  stroke-dasharray: 119.4;
  stroke-dashoffset: 0;
  filter: drop-shadow(0 0 4px rgba(34, 197, 94, 0.55));
  animation: t-run 2.6s linear forwards;
}

.toast.paused .prg {
  animation-play-state: paused;
}

.ck {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  color: #16a34a;
}

/* Copy failed: red instead of green */
.toast.failed .prg {
  stroke: #ef4444;
}

.toast.failed .ck {
  color: #dc2626;
}

html.dark .ck {
  color: #4ade80;
}

.ck svg {
  animation: t-tick 0.4s 0.15s var(--ql-ease) both;
}

.t-txt {
  display: flex;
  flex-direction: column;
  gap: 1px;
  min-width: 0;
  padding-right: 8px;
}

.t-txt b {
  font-size: 13.5px;
  font-weight: 600;
  line-height: 1.3;
}

.t-txt small {
  font-size: 12px;
  line-height: 1.3;
  color: var(--vp-c-text-2);
}

.t-x {
  margin-left: auto;
  flex-shrink: 0;
  width: 28px;
  height: 28px;
  border-radius: var(--ql-r-sm);
  display: grid;
  place-items: center;
  cursor: pointer;
  color: var(--vp-c-text-2);
  background: rgba(127, 127, 127, 0.1);
  transition: background-color 0.2s, color 0.2s, transform 0.15s;
}

.t-x:hover {
  background: rgba(127, 127, 127, 0.22);
  color: var(--vp-c-text-1);
}

.t-x:active {
  transform: scale(0.9);
}

.t-x:focus-visible {
  outline: 2px solid #3b8cff;
  outline-offset: 2px;
}

@keyframes t-pop {
  from {
    transform: scale(0.4);
    opacity: 0;
  }

  to {
    transform: scale(1);
    opacity: 1;
  }
}

@keyframes t-tick {
  from {
    opacity: 0;
    transform: scale(0.4) rotate(-20deg);
  }

  to {
    opacity: 1;
    transform: none;
  }
}

@keyframes t-run {
  to {
    stroke-dashoffset: 119.4;
  }
}

@media (max-width: 640px) {
  .toast {
    right: auto;
    left: 50%;
    translate: -50% 0;
    bottom: 20px;
  }
}

@media (prefers-reduced-motion: reduce) {

  .t-ring,
  .ck svg {
    animation: none;
  }
}

.toast-enter-active,
.toast-leave-active {
  transition: opacity 0.35s var(--ql-ease), transform 0.45s var(--ql-ease);
}

.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateY(18px) scale(0.96);
}

.spin {
  animation: spinning 0.8s linear infinite;
}

@keyframes spinning {
  to {
    transform: rotate(360deg);
  }
}
</style>
