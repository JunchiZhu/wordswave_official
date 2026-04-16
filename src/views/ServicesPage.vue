<template>
  <div class="services-page">
    <Header :isHover="false" />
    <PageIntroHero
      :badge="t('services.page.badge')"
      :title="t('services.page.title')"
      :description="t('services.page.description')"
    />

    <section class="services-content">
      <div class="content-container">
        <div class="process-section">
          <div class="section-heading">
            <span class="section-badge">{{ t('services.process.badge') }}</span>
            <h2>{{ t('services.process.title') }}</h2>
            <p>{{ t('services.process.description') }}</p>
          </div>

          <div class="process-grid">
            <article
              v-for="step in processSteps"
              :key="step.title"
              class="process-card"
            >
              <span class="step-index">{{ step.index }}</span>
              <h3>{{ step.title }}</h3>
              <p>{{ step.description }}</p>
            </article>
          </div>
        </div>

        <Pricing />
      </div>
    </section>

    <Footer />
  </div>
</template>

<script>
import HomeHeader from '@/components/HomeHeader.vue';
import HomeFooter from '@/components/HomeFooter.vue';
import PageIntroHero from '@/components/PageIntroHero.vue';
import Pricing from '@/components/ProductPricing.vue';

export default {
  components: {
    Header: HomeHeader,
    Footer: HomeFooter,
    PageIntroHero,
    Pricing,
  },
  computed: {
    processSteps() {
      return this.tm('services.process.steps');
    },
  },
};
</script>

<style scoped>
.services-page {
  width: 100%;
  color: #0f172a;
  background-color: #ffffff;
  overflow-x: hidden;
}

.services-content {
  background-color: #ffffff;
  width: 100%;
  position: relative;
  padding: 0 3vw clamp(84px, 9vw, 120px);
  z-index: 2;
}

.content-container {
  max-width: min(94vw, 1400px);
  margin: 0 auto;
}

.process-section {
  margin-bottom: clamp(56px, 7vw, 86px);
}

.section-heading {
  max-width: 780px;
  margin: 0 auto 40px;
  text-align: center;
}

.section-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 34px;
  padding: 0 14px;
  border-radius: 999px;
  background: #e9f0ff;
  color: #3e72e8;
  font-size: 1.3rem;
  font-weight: 700;
}

.section-heading h2 {
  margin: 22px 0 16px;
  font-size: clamp(3.2rem, 4vw, 4.8rem);
  line-height: 1.1;
  font-weight: 800;
  color: #0f172a;
}

.section-heading p {
  margin: 0;
  font-size: clamp(1.6rem, 1.9vw, 2rem);
  line-height: 1.8;
  color: #64748b;
  font-weight: 600;
}

.process-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 18px;
}

.process-card {
  padding: 28px 24px;
  border-radius: 24px;
  background: linear-gradient(180deg, #fbfdff 0%, #f4f8ff 100%);
  border: 1px solid #e3ecfb;
}

.step-index {
  display: inline-flex;
  margin-bottom: 18px;
  font-size: 1.35rem;
  line-height: 1;
  font-weight: 800;
  color: #3e72e8;
}

.process-card h3 {
  margin: 0 0 12px;
  font-size: clamp(1.9rem, 2vw, 2.4rem);
  line-height: 1.3;
  color: #0f172a;
}

.process-card p {
  margin: 0;
  font-size: clamp(1.42rem, 1.45vw, 1.62rem);
  line-height: 1.8;
  color: #64748b;
  font-weight: 600;
}

@media (max-width: 1080px) {
  .process-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 768px) {
  .services-content {
    padding: 0 18px 72px;
  }

  .process-grid {
    grid-template-columns: 1fr;
  }
}
</style>
