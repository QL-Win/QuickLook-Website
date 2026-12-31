<template>
    <Transition name="btt">
        <!-- v-show uses display:none, so a hidden button is also hidden from the keyboard and screen readers -->
        <button v-show="isDocs && visible" type="button" class="btt" aria-label="Back to top" @click="goTop">
            <ArrowUp :size="20" :stroke-width="2.2" aria-hidden="true" />
        </button>
    </Transition>
</template>

<script setup lang="ts">
import { ArrowUp } from '@lucide/vue'
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useData, useRoute } from 'vitepress'
import { scrollToTop } from '../composables/useSmoothScroll'

const route = useRoute()
const { frontmatter, page } = useData()
// Docs pages only: not the home page and not the 404 page
const isDocs = computed(() => !page.value.isNotFound && frontmatter.value.layout !== 'home')
const visible = ref(false)
let frame = 0

function update() {
    frame = 0
    visible.value = window.scrollY > window.innerHeight
}

// At most one check per frame, so scrolling stays smooth
function schedule() {
    if (!frame) frame = requestAnimationFrame(update)
}

function goTop(event: MouseEvent) {
    // The button disappears at the top, so keyboard users (detail 0) are moved to the logo link
    if (event.detail === 0) {
        document.querySelector<HTMLElement>('.VPNavBarTitle a')?.focus({ preventScroll: true })
    }
    scrollToTop()
}

onMounted(() => {
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule, { passive: true })
})

// A new page can be shorter or longer, so check again
watch(() => route.path, () => nextTick(schedule))

onBeforeUnmount(() => {
    window.removeEventListener('scroll', schedule)
    window.removeEventListener('resize', schedule)
    cancelAnimationFrame(frame)
})
</script>

<style scoped>
.btt {
    position: fixed;
    right: calc(28px + env(safe-area-inset-right, 0px));
    bottom: calc(28px + env(safe-area-inset-bottom, 0px));
    z-index: 25;
    /* below the navbar, phone menu, search box and toast */
    display: grid;
    place-items: center;
    width: 46px;
    height: 46px;
    border-radius: 50%;
    color: var(--vp-c-brand-1);
    background: var(--ql-glass);
    border: 1px solid color-mix(in srgb, var(--vp-c-brand-1) 40%, transparent);
    -webkit-backdrop-filter: blur(24px) saturate(180%);
    backdrop-filter: blur(24px) saturate(180%);
    box-shadow: 0 0 24px -6px color-mix(in srgb, var(--vp-c-brand-1) 55%, transparent);
}

.btt:hover {
    border-color: var(--vp-c-brand-1);
}

.btt:focus-visible {
    outline: 2px solid var(--vp-c-brand-1);
    outline-offset: 3px;
}

@media (max-width: 767px) {
    .btt {
        right: calc(16px + env(safe-area-inset-right, 0px));
        bottom: calc(16px + env(safe-area-inset-bottom, 0px));
        width: 42px;
        height: 42px;
    }
}

.btt-enter-active,
.btt-leave-active {
    transition: opacity 0.25s ease, translate 0.25s ease;
}

.btt-enter-from,
.btt-leave-to {
    opacity: 0;
    translate: 0 8px;
}

@media (prefers-reduced-motion: reduce) {

    .btt-enter-active,
    .btt-leave-active {
        transition: none;
    }
}
</style>