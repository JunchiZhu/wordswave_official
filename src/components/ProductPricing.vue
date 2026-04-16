<template>
  <section class="pricing-section">
    <div class="pricing-container">
      <div class="section-header">
        <span class="section-badge">{{ t('services.pricing.badge') }}</span>
        <h2 class="title">{{ t('services.pricing.title') }}</h2>
        <p class="description">{{ t('services.pricing.description') }}</p>
      </div>

      <div class="pricing-grid">
        <article
          v-for="plan in plans"
          :key="plan.name"
          class="pricing-card"
          :class="{ featured: plan.featured }"
        >
          <span v-if="plan.featured" class="featured-badge">{{ t('services.pricing.featuredBadge') }}</span>

          <div class="plan-header">
            <h3 class="plan-name">{{ plan.name }}</h3>
            <p class="plan-desc">{{ plan.description }}</p>
          </div>

          <div class="plan-capacity">
            <span class="capacity-prefix">{{ plan.capacityPrefix }}</span>
            <span class="capacity-number">{{ plan.capacityNumber }}</span>
            <span class="capacity-unit">{{ plan.capacityUnit }}</span>
          </div>

          <div class="plan-divider"></div>

          <ul class="feature-list">
            <li v-for="feature in plan.features" :key="feature">
              <span class="feature-dot"></span>
              <span>{{ feature }}</span>
            </li>
          </ul>

          <button
            type="button"
            class="contact-button"
            :class="{ featured: plan.featured }"
            @click="scrollToContact"
          >
            {{ t('services.pricing.button') }}
          </button>
        </article>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'ProductPricing',
  computed: {
    plans() {
      return this.tm('services.pricing.plans');
    },
  },
  methods: {
    scrollToContact() {
      this.$router.push({ path: '/contact', query: { section: 'contact-form' } });
    },
  },
};
</script>

<style scoped>
.pricing-section {
  width: 100%;
  background: #ffffff;
  color: #0f172a;
  padding: clamp(84px, 8vw, 120px) 24px;
  box-sizing: border-box;
}

.pricing-container {
  max-width: 1080px;
  margin: 0 auto;
}

.section-header {
  text-align: center;
  margin-bottom: clamp(42px, 5vw, 64px);
}

.section-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 9px 16px;
  border-radius: 999px;
  background: #e8f0ff;
  color: #4f7fe8;
  font-size: 1.3rem;
  font-weight: 700;
}

.title {
  margin: 24px 0 18px;
  font-size: clamp(3.8rem, 5vw, 5.6rem);
  line-height: 1.12;
  font-weight: 800;
  color: #0f172a;
}

.description {
  margin: 0;
  font-size: clamp(1.65rem, 2vw, 2.1rem);
  line-height: 1.8;
  color: #7b8aa2;
  font-weight: 600;
}

.pricing-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
  align-items: stretch;
}

.pricing-card {
  position: relative;
  background: linear-gradient(180deg, #ffffff 0%, #f8fbff 100%);
  border: 1px solid #e6ebf4;
  border-radius: 24px;
  padding: 34px 28px 28px;
  box-shadow: 0 12px 28px rgba(148, 163, 184, 0.08);
  display: flex;
  flex-direction: column;
  text-align: left;
}

.pricing-card.featured {
  border-color: #5a7ff0;
  box-shadow: 0 18px 42px rgba(80, 111, 222, 0.16);
}

.featured-badge {
  position: absolute;
  top: -12px;
  left: 50%;
  transform: translateX(-50%);
  background: linear-gradient(90deg, #3e74f8, #6a4df3);
  color: #ffffff;
  padding: 8px 16px;
  border-radius: 999px;
  font-size: 1.25rem;
  font-weight: 800;
  box-shadow: 0 10px 20px rgba(73, 101, 226, 0.25);
}

.plan-header {
  margin-bottom: 26px;
}

.plan-name {
  margin: 0 0 12px;
  font-size: clamp(2rem, 2.4vw, 2.8rem);
  line-height: 1.25;
  font-weight: 800;
  color: #1e293b;
}

.plan-desc {
  margin: 0;
  font-size: clamp(1.35rem, 1.45vw, 1.62rem);
  line-height: 1.7;
  color: #8a97ab;
  font-weight: 600;
}

.plan-capacity {
  display: flex;
  align-items: flex-end;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 26px;
  color: #0f172a;
}

.capacity-prefix,
.capacity-unit {
  font-size: clamp(1.75rem, 1.9vw, 2rem);
  line-height: 1.4;
  font-weight: 700;
}

.capacity-number {
  font-size: clamp(4.4rem, 5vw, 5.8rem);
  line-height: 0.95;
  font-weight: 900;
}

.plan-divider {
  width: 100%;
  height: 1px;
  background: #e8edf5;
  margin-bottom: 24px;
}

.feature-list {
  list-style: none;
  padding: 0;
  margin: 0 0 28px;
  display: grid;
  gap: 14px;
  flex: 1;
}

.feature-list li {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  font-size: clamp(1.42rem, 1.52vw, 1.68rem);
  line-height: 1.75;
  color: #5f6f87;
  font-weight: 600;
}

.feature-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #3f74f8;
  margin-top: 10px;
  flex-shrink: 0;
}

.contact-button {
  width: 100%;
  min-height: 54px;
  border-radius: 14px;
  border: 2px solid #4b79f0;
  background: #ffffff;
  color: #3d6ee6;
  font-size: 1.6rem;
  font-weight: 800;
  cursor: pointer;
  transition: transform 0.24s ease, box-shadow 0.24s ease, background 0.24s ease;
}

.contact-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 22px rgba(73, 103, 225, 0.14);
}

.contact-button.featured {
  border: none;
  color: #ffffff;
  background: linear-gradient(90deg, #3e74f8, #6a4df3);
  box-shadow: 0 14px 24px rgba(73, 103, 225, 0.2);
}

.contact-button.featured:hover {
  box-shadow: 0 18px 30px rgba(73, 103, 225, 0.25);
}

@media (max-width: 1080px) {
  .pricing-grid {
    grid-template-columns: 1fr;
  }

  .pricing-card.featured {
    order: -1;
  }
}

@media (max-width: 768px) {
  .pricing-section {
    padding: 72px 18px;
  }

  .pricing-card {
    padding: 30px 22px 24px;
    border-radius: 22px;
  }

  .title {
    margin-top: 20px;
  }
}
</style>
