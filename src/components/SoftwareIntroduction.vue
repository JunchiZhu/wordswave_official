<template>
  <section class="software-intro">
    <div class="section-header">
      <span class="section-badge">{{ t('software.header.badge') }}</span>
      <h1 class="title">{{ t('software.header.title') }}</h1>
      <p class="description">
        {{ t('software.header.description') }}
      </p>
    </div>

    <section class="system-overview">
      <div class="section-header compact">
        <span class="section-badge">{{ t('software.overview.badge') }}</span>
        <h2 class="sub-title">{{ t('software.overview.title') }}</h2>
      </div>

      <div class="overview-grid">
        <article class="overview-card" v-for="card in overviewCards" :key="card.title">
          <h3>{{ card.title }}</h3>
          <p>{{ card.description }}</p>
        </article>
      </div>
    </section>

    <section class="core-features">
      <div class="section-header compact">
        <span class="section-badge">{{ t('software.modules.badge') }}</span>
        <h2 class="title">{{ t('software.modules.title') }}</h2>
      </div>

      <div class="features-grid">
        <article class="feature" v-for="feature in features" :key="feature.title">
          <div class="feature-header">
            <span class="feature-kicker">{{ feature.kicker }}</span>
            <h3>{{ feature.title }}</h3>
            <p>{{ feature.summary }}</p>
          </div>

          <ul class="feature-list">
            <li v-for="(item, idx) in feature.details" :key="idx">
              <span class="list-dot"></span>
              <span>{{ item }}</span>
            </li>
          </ul>
        </article>
      </div>
    </section>
  </section>
</template>

<script>
export default {
  name: 'SoftwareIntroduction',
  computed: {
    overviewCards() {
      return this.tm('software.overview.cards');
    },
    features() {
      return this.tm('software.modules.items');
    },
  },
};
</script>

<style scoped>
.software-intro {
  width: 100%;
  color: #0f172a;
}

.section-header {
  text-align: center;
  margin-bottom: clamp(36px, 4vw, 52px);
}

.section-header.compact {
  margin-bottom: 30px;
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
  font-size: 1.28rem;
  font-weight: 700;
}

.title {
  margin: 22px 0 16px;
  font-size: clamp(3.4rem, 4.2vw, 5.2rem);
  line-height: 1.1;
  color: #0f172a;
}

.sub-title {
  margin: 20px 0 0;
  font-size: clamp(2.8rem, 3.4vw, 4rem);
  line-height: 1.18;
  color: #0f172a;
}

.description {
  max-width: 760px;
  margin: 0 auto;
  font-size: clamp(1.6rem, 1.9vw, 2rem);
  line-height: 1.8;
  color: #64748b;
  font-weight: 600;
}

.system-overview,
.core-features {
  margin-bottom: clamp(56px, 7vw, 88px);
}

.overview-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}

.overview-card,
.feature {
  border-radius: 24px;
  border: 1px solid #e3ecfb;
  background: linear-gradient(180deg, #ffffff 0%, #f8fbff 100%);
  box-shadow: 0 12px 28px rgba(148, 163, 184, 0.08);
}

.overview-card {
  padding: 28px 24px;
  text-align: left;
}

.overview-card h3 {
  margin: 0 0 12px;
  font-size: clamp(2rem, 2.2vw, 2.4rem);
  line-height: 1.3;
}

.overview-card p {
  margin: 0;
  font-size: clamp(1.45rem, 1.55vw, 1.66rem);
  line-height: 1.85;
  color: #64748b;
  font-weight: 600;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;
}

.feature {
  overflow: hidden;
}

.feature-header {
  padding: 28px 28px 22px;
  text-align: left;
  border-bottom: 1px solid #e9eef8;
}

.feature-kicker {
  display: inline-flex;
  margin-bottom: 14px;
  font-size: 1.22rem;
  color: #3e72e8;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.feature-header h3 {
  margin: 0 0 12px;
  font-size: clamp(2.4rem, 2.8vw, 3rem);
  line-height: 1.2;
}

.feature-header p {
  margin: 0;
  font-size: clamp(1.5rem, 1.65vw, 1.75rem);
  line-height: 1.8;
  color: #64748b;
  font-weight: 600;
}

.feature-list {
  list-style: none;
  padding: 24px 28px 28px;
  margin: 0;
  display: grid;
  gap: 16px;
}

.feature-list li {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  font-size: clamp(1.45rem, 1.5vw, 1.62rem);
  line-height: 1.8;
  color: #475569;
  font-weight: 600;
}

.list-dot {
  width: 8px;
  height: 8px;
  margin-top: 10px;
  border-radius: 50%;
  background: #3e72e8;
  flex-shrink: 0;
}

@media (max-width: 1080px) {
  .overview-grid {
    grid-template-columns: 1fr;
  }

  .features-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .feature-header,
  .feature-list,
  .overview-card {
    padding-left: 22px;
    padding-right: 22px;
  }
}
</style>
