<template>
  <section class="hero">
    <div class="hero-backdrop"></div>

    <div class="hero-content" :style="textStyle">
      <div class="hero-copy">
        <span class="hero-badge">{{ t('home.hero.badge') }}</span>
        <h1 class="hero-title">{{ t('home.hero.title') }}</h1>
        <p class="hero-subtitle">
          {{ t('home.hero.subtitle') }}
        </p>

        <div class="hero-actions">
          <router-link class="primary-action" to="/contact">{{ t('home.hero.primaryAction') }}</router-link>
          <router-link class="secondary-action" to="/industry">{{ t('home.hero.secondaryAction') }}</router-link>
        </div>
      </div>

      <div class="hero-highlights">
        <article v-for="item in highlights" :key="item.title" class="highlight-item">
          <span class="highlight-label">{{ item.label }}</span>
          <h2>{{ item.title }}</h2>
          <p>{{ item.description }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'HeroSection',
  props: {
    scrollY: Number,
  },
  computed: {
    highlights() {
      return this.tm('home.hero.highlights');
    },
    textStyle() {
      const progress = Math.min(this.scrollY / 420, 1);

      return {
        opacity: 1 - progress * 0.65,
        transform: `translateY(${progress * 26}px)`,
      };
    },
  },
};
</script>

<style scoped>
.hero {
  position: fixed;
  inset: 0;
  min-height: 100vh;
  padding: 104px 24px 52px;
  background: linear-gradient(180deg, #04070f 0%, #07111f 58%, #0b1525 100%);
  overflow: hidden;
  z-index: 1;
}

.hero-backdrop {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(circle at 18% 24%, rgba(72, 120, 255, 0.28), transparent 24%),
    radial-gradient(circle at 82% 20%, rgba(38, 85, 198, 0.18), transparent 18%),
    url('@/assets/background.gif') center center / cover no-repeat;
  opacity: 0.24;
}

.hero-content {
  position: relative;
  z-index: 1;
  width: min(1180px, 100%);
  min-height: calc(100vh - 156px);
  margin: 0 auto;
  display: grid;
  grid-template-columns: minmax(0, 1.08fr) minmax(320px, 0.72fr);
  gap: clamp(32px, 4vw, 72px);
  align-items: end;
  transition: opacity 0.24s ease, transform 0.24s ease;
}

.hero-copy {
  max-width: 700px;
  align-self: center;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 34px;
  padding: 0 14px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.12);
  color: #dbeafe;
  font-size: 1.28rem;
  font-weight: 700;
  letter-spacing: 0.04em;
}

.hero-title {
  margin: 22px 0 18px;
  font-size: clamp(4.4rem, 6vw, 7.2rem);
  line-height: 1.02;
  font-weight: 800;
  color: #ffffff;
  letter-spacing: -0.03em;
}

.hero-subtitle {
  max-width: 640px;
  margin: 0;
  font-size: clamp(1.7rem, 2vw, 2.15rem);
  line-height: 1.9;
  color: rgba(226, 232, 240, 0.82);
  font-weight: 600;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin-top: 34px;
}

.primary-action,
.secondary-action {
  min-width: 144px;
  min-height: 54px;
  padding: 0 24px;
  border-radius: 999px;
  text-decoration: none;
  font-size: 1.58rem;
  font-weight: 800;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.24s ease, box-shadow 0.24s ease, background 0.24s ease;
}

.primary-action {
  background: linear-gradient(90deg, #3e74f8, #6a4df3);
  color: #ffffff;
  box-shadow: 0 16px 30px rgba(62, 116, 248, 0.24);
}

.secondary-action {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.14);
  color: #ffffff;
}

.primary-action:hover,
.secondary-action:hover {
  transform: translateY(-2px);
}

.hero-highlights {
  display: grid;
  gap: 22px;
  align-self: end;
  padding-bottom: 10px;
}

.highlight-item {
  padding-left: 18px;
  border-left: 2px solid rgba(148, 163, 184, 0.34);
}

.highlight-label {
  display: inline-flex;
  margin-bottom: 12px;
  font-size: 1.28rem;
  line-height: 1;
  color: #8fb1ff;
  font-weight: 700;
}

.highlight-item h2 {
  margin: 0 0 8px;
  font-size: clamp(2rem, 2.2vw, 2.7rem);
  line-height: 1.3;
  color: #ffffff;
}

.highlight-item p {
  margin: 0;
  font-size: clamp(1.42rem, 1.5vw, 1.66rem);
  line-height: 1.8;
  color: rgba(226, 232, 240, 0.72);
  font-weight: 600;
}

@media (max-width: 980px) {
  .hero {
    padding-top: 94px;
  }

  .hero-content {
    grid-template-columns: 1fr;
    align-items: start;
  }

  .hero-copy {
    align-self: end;
  }
}

@media (max-width: 768px) {
  .hero {
    padding: 90px 18px 40px;
  }

  .hero-content {
    min-height: calc(100vh - 130px);
  }

  .hero-title {
    margin-top: 18px;
  }

  .hero-actions {
    flex-direction: column;
    align-items: stretch;
  }

  .primary-action,
  .secondary-action {
    width: 100%;
  }
}
</style>
