<template>
  <section class="wrap">
    <div class="ql-card cta ql-reveal">
      <div class="cta-bg" aria-hidden="true"><i /><i /></div>
      <div class="cta-logo"><img :src="withBase('/logo.svg')" alt="" /></div>
      <h2>{{ t('cta.heading') }}</h2>
      <p>{{ t('cta.text') }}</p>
      <div class="buttons">
        <DownloadButton class="btn ql-pri">
          {{ release ? t('cta.downloadTag', { tag: release.tag }) : t('cta.download') }}
        </DownloadButton>
        <a class="btn ghost" href="https://github.com/QL-Win/QuickLook/releases" target="_blank"
          rel="noopener">{{ t('cta.github') }}</a>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { withBase } from 'vitepress'
import { useRelease } from '../../composables/useRelease'
import { useT } from '../../composables/useT'
import DownloadButton from '../DownloadButton.vue'

const { t } = useT()

// The button shows the latest version number once it is known
const { release, fetchRelease } = useRelease()
onMounted(fetchRelease)
</script>

<style scoped>
.cta {
  position: relative;
  overflow: hidden;
  isolation: isolate;
  text-align: center;
  padding: 84px 24px 76px;
  border-radius: var(--ql-r-xl);
}

.cta>* {
  position: relative;
}

/* Moving light behind the content: two soft blobs and a faint grid */
.cta>.cta-bg {
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
}

.cta-bg::before {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0.55;
  background-image: linear-gradient(var(--ql-line) 1px, transparent 1px), linear-gradient(90deg, var(--ql-line) 1px, transparent 1px);
  background-size: 44px 44px;
  mask-image: radial-gradient(ellipse 60% 70% at 50% 35%, #000, transparent);
  -webkit-mask-image: radial-gradient(ellipse 60% 70% at 50% 35%, #000, transparent);
}

.cta-bg i {
  position: absolute;
  border-radius: 50%;
  filter: blur(60px);
}

.cta-bg i:nth-child(1) {
  width: 62%;
  height: 80%;
  left: 19%;
  top: -34%;
  background: var(--ql-glow);
  animation: drift 14s ease-in-out infinite alternate;
}

.cta-bg i:nth-child(2) {
  width: 40%;
  height: 60%;
  right: -8%;
  bottom: -30%;
  background: rgba(147, 166, 201, 0.28);
  animation: drift 18s ease-in-out infinite alternate-reverse;
}

@keyframes drift {
  to {
    transform: translate(7%, 9%) scale(1.12);
  }
}

/* The logo floats, with a light circling its edge and a glow breathing behind it */
.cta-logo {
  position: relative;
  width: 108px;
  height: 108px;
  margin: 0 auto 32px;
  animation: float 6s ease-in-out infinite;
}

@keyframes float {
  50% {
    transform: translateY(-8px);
  }
}

.cta-logo::before {
  content: "";
  position: absolute;
  inset: -7px;
  border-radius: calc(var(--ql-r-xl) + 7px);
  padding: 2px;
  background: conic-gradient(from var(--ang), transparent 0 55%, rgba(43, 149, 232, 0.9) 80%, #cfe6ff 92%, transparent 100%);
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  animation: home-spin 5s linear infinite;
}

.cta-logo::after {
  content: "";
  position: absolute;
  inset: 14px;
  z-index: -1;
  border-radius: calc(var(--ql-r-xl) - 14px);
  background: #0b7bd0;
  filter: blur(34px);
  opacity: 0.55;
  animation: breathe-logo 4s ease-in-out infinite;
}

@keyframes breathe-logo {
  50% {
    opacity: 0.9;
    transform: scale(1.25);
  }
}

/* The icon has a transparent background, so the glass tile shows behind it.
   The padding centres it: its artwork sits close to the top and bottom edges and leans left (the door is heavy),
   so there is a little more space on the left than on the right. */
.cta img {
  display: block;
  width: 108px;
  height: 108px;
  box-sizing: border-box;
  padding: 8px 5px 8px 11px;
  object-fit: contain;
  border-radius: var(--ql-r-xl);
  box-shadow: inset 0 1px rgba(255, 255, 255, 0.3), 0 24px 50px -16px #0063af;
}

.ql-home .cta h2 {
  font-size: clamp(1.9rem, 4vw, 3.2rem);
  margin-bottom: 14px;
}

.cta>p {
  margin-bottom: 34px;
  font-size: 17px;
}

.cta .btn {
  padding: 15px 32px;
  font-size: 16px;
}

/* The same sheen as the Space key, sweeping over the big download button */
.cta .btn.ql-pri::before {
  content: "";
  position: absolute;
  top: -20%;
  bottom: -20%;
  left: 0;
  width: 34%;
  pointer-events: none;
  background: linear-gradient(100deg, transparent, rgba(255, 255, 255, 0.45), transparent);
  transform: translateX(-160%) skewX(-18deg);
  animation: home-sheen 5s ease-in-out 1.5s infinite;
}

.cta .btn.ql-pri:hover {
  box-shadow: inset 0 1px rgba(255, 255, 255, 0.35), 0 18px 50px -8px rgba(43, 149, 232, 0.95);
}

@media (max-width: 520px) {
  .cta .buttons {
    flex-direction: column;
    align-items: center;
  }

  .cta .btn {
    min-width: 240px;
    text-align: center;
  }
}
</style>
