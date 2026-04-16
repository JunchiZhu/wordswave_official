<template>
  <section class="product-features" :style="{ top: Math.max(heroHeight - scrollY, 0) + 'px' }">
    <div class="features-container">
      <div class="section-intro">
        <span class="section-badge">{{ t('home.featureSection.badge') }}</span>
        <h2 class="section-title">{{ t('home.featureSection.title') }}</h2>
        <p class="subheading">
          {{ t('home.featureSection.subtitle') }}
        </p>
      </div>

      <div class="features-grid">
        <article
          v-for="(feature, index) in features"
          :key="index"
          class="feature-card"
        >
          <div class="icon-shell" :class="feature.tint">
            <span class="feature-icon" aria-hidden="true">{{ feature.icon }}</span>
          </div>
          <h3 class="feature-title">{{ feature.title }}</h3>
          <p class="feature-description">{{ feature.description }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  props: {
    scrollY: Number,
    heroHeight: Number,
  },
  computed: {
    features() {
      return this.tm('home.featureSection.items');
    },
  },
};
</script>

<style scoped>
.product-features {
  background: #ffffff;
  color: #1e293b;
  width: 100%;
  position: relative;
  padding: clamp(88px, 8vw, 128px) 24px;
  z-index: 2;
}

.features-container {
  max-width: 1100px;
  margin: 0 auto;
}

.section-intro {
  text-align: center;
  margin-bottom: clamp(40px, 5vw, 64px);
}

.section-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 8px 14px;
  border-radius: 999px;
  background: #e6eefc;
  color: #4f7fe8;
  font-size: 1.3rem;
  font-weight: 700;
  letter-spacing: 0.04em;
}

.section-title {
  margin: 22px 0 18px;
  font-size: clamp(3.6rem, 5vw, 5.6rem);
  line-height: 1.1;
  font-weight: 800;
  color: #0f172a;
}

.subheading {
  max-width: 760px;
  margin: 0 auto;
  font-size: clamp(1.7rem, 2vw, 2.2rem);
  line-height: 1.8;
  color: #7c8ba1;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 22px;
}

.feature-card {
  min-height: 246px;
  padding: 32px;
  border-radius: 24px;
  background: linear-gradient(180deg, #fbfdff 0%, #f7faff 100%);
  box-shadow: 0 14px 30px rgba(148, 163, 184, 0.12);
  border: 1px solid rgba(226, 232, 240, 0.95);
  transition: transform 0.28s ease, box-shadow 0.28s ease;
}

.feature-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 20px 40px rgba(148, 163, 184, 0.16);
}

.icon-shell {
  width: 56px;
  height: 56px;
  border-radius: 16px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 26px;
}

.feature-icon {
  font-size: 2.5rem;
  line-height: 1;
}

.tint-blue {
  background: #dce8ff;
}

.tint-purple {
  background: #eee3ff;
}

.tint-green {
  background: #dcf8e7;
}

.tint-amber {
  background: #fff0d7;
}

.tint-mint {
  background: #d9f7f1;
}

.tint-rose {
  background: #ffe2e2;
}

.feature-title {
  margin: 0 0 16px;
  font-size: clamp(2rem, 2.2vw, 2.6rem);
  line-height: 1.25;
  font-weight: 800;
  color: #0f172a;
}

.feature-description {
  margin: 0;
  font-size: clamp(1.45rem, 1.5vw, 1.72rem);
  line-height: 1.9;
  color: #7c8ba1;
}

@media (max-width: 1080px) {
  .features-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 768px) {
  .product-features {
    padding: 72px 20px;
  }

  .section-title {
    margin-top: 18px;
  }

  .subheading {
    max-width: 100%;
    line-height: 1.7;
  }

  .features-grid {
    grid-template-columns: 1fr;
  }

  .feature-card {
    min-height: auto;
    padding: 26px 24px;
    border-radius: 22px;
  }
}
</style>
