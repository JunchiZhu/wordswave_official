<template>
  <section class="core-capability-section" :style="{ top: `${Math.max(heroHeight - scrollY, 0)}px` }">
    <div class="core-capability-container">
      <div class="section-intro">
        <span class="section-badge">{{ t('home.coreSection.badge') }}</span>
        <h2 class="section-title">{{ t('home.coreSection.title') }}</h2>
        <p class="section-subtitle">{{ t('home.coreSection.subtitle') }}</p>
      </div>

      <div class="tab-switcher" role="tablist" :aria-label="t('home.coreSection.ariaLabel')">
        <button
          v-for="tab in capabilities"
          :key="tab.id"
          type="button"
          class="tab-button"
          :class="{ active: activeCapability === tab.id }"
          :aria-selected="activeCapability === tab.id"
          @click="activeCapability = tab.id"
        >
          <span class="tab-icon" aria-hidden="true">{{ tab.icon }}</span>
          <span>{{ tab.label }}</span>
        </button>
      </div>

      <div class="capability-layout">
        <div class="capability-copy">
          <h3 class="capability-title">{{ currentCapability.title }}</h3>
          <p class="capability-description">{{ currentCapability.description }}</p>

          <ul class="capability-points">
            <li v-for="point in currentCapability.points" :key="point">
              <span class="point-check" aria-hidden="true">✓</span>
              <span>{{ point }}</span>
            </li>
          </ul>
        </div>

        <div class="capability-panel">
          <div
            v-for="item in currentCapability.panelItems"
            :key="item.label"
            class="panel-row"
          >
            <div class="panel-label-group">
              <span class="panel-icon" aria-hidden="true">{{ item.icon }}</span>
              <span class="panel-label">{{ item.label }}</span>
            </div>
            <span class="panel-status" :class="item.statusClass">{{ item.status }}</span>
          </div>
        </div>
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
  data() {
    return {
      activeCapability: 'memory',
    };
  },
  computed: {
    capabilities() {
      return this.tm('home.coreSection.capabilities');
    },
    currentCapability() {
      return this.capabilities.find((item) => item.id === this.activeCapability) || this.capabilities[0];
    },
  },
};
</script>

<style scoped>
.core-capability-section {
  width: 100%;
  position: relative;
  z-index: 2;
  padding: clamp(88px, 8vw, 124px) 24px;
  background: #ffffff;
  color: #0f172a;
}

.core-capability-container {
  max-width: 1180px;
  margin: 0 auto;
}

.section-intro {
  text-align: center;
  margin-bottom: 36px;
}

.section-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 84px;
  padding: 9px 16px;
  border-radius: 999px;
  background: #eaf1ff;
  color: #3568e6;
  font-size: 1.3rem;
  font-weight: 700;
}

.section-title {
  margin: 26px 0 18px;
  font-size: clamp(3.8rem, 4.8vw, 5.8rem);
  line-height: 1.08;
  font-weight: 800;
  color: #0f172a;
}

.section-subtitle {
  margin: 0 auto;
  max-width: 760px;
  font-size: clamp(1.7rem, 2vw, 2.2rem);
  line-height: 1.8;
  color: #7b8aa2;
  font-weight: 600;
}

.tab-switcher {
  display: flex;
  justify-content: center;
  gap: 12px;
  margin-bottom: clamp(42px, 5vw, 60px);
  flex-wrap: wrap;
}

.tab-button {
  min-width: 150px;
  padding: 14px 24px;
  border-radius: 16px;
  border: 1px solid #d7dfec;
  background: #ffffff;
  color: #334155;
  font-size: 1.85rem;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  cursor: pointer;
  transition: all 0.24s ease;
}

.tab-button:hover {
  border-color: #8fb1ff;
  transform: translateY(-1px);
}

.tab-button.active {
  background: linear-gradient(180deg, #3d7cff 0%, #3167ea 100%);
  border-color: transparent;
  color: #ffffff;
  box-shadow: 0 16px 28px rgba(59, 108, 231, 0.22);
}

.tab-icon {
  font-size: 1.9rem;
}

.capability-layout {
  display: grid;
  grid-template-columns: minmax(0, 1.02fr) minmax(0, 1fr);
  gap: clamp(28px, 4vw, 56px);
  align-items: center;
}

.capability-copy {
  padding-right: 8px;
}

.capability-title {
  margin: 0 0 22px;
  font-size: clamp(2.8rem, 3.6vw, 4.2rem);
  line-height: 1.2;
  font-weight: 800;
  color: #0f172a;
}

.capability-description {
  margin: 0 0 28px;
  font-size: clamp(1.55rem, 1.75vw, 1.95rem);
  line-height: 1.95;
  color: #7b8aa2;
  font-weight: 600;
}

.capability-points {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  gap: 16px;
}

.capability-points li {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  font-size: clamp(1.5rem, 1.65vw, 1.82rem);
  line-height: 1.7;
  color: #5f6f87;
  font-weight: 600;
}

.point-check {
  width: 26px;
  height: 26px;
  border-radius: 8px;
  background: #daf7e4;
  color: #28b463;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  font-size: 1.4rem;
  font-weight: 900;
  margin-top: 2px;
}

.capability-panel {
  background: #f3f6fb;
  border: 1px solid #e4ebf5;
  border-radius: 22px;
  padding: 18px 0;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.8);
}

.panel-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 22px 28px;
  border-bottom: 1px solid #e3eaf4;
}

.panel-row:last-child {
  border-bottom: none;
}

.panel-label-group {
  display: flex;
  align-items: center;
  gap: 14px;
  min-width: 0;
}

.panel-icon {
  font-size: 2rem;
  flex-shrink: 0;
}

.panel-label {
  font-size: clamp(1.45rem, 1.5vw, 1.72rem);
  color: #5c6b83;
  font-weight: 700;
  word-break: break-word;
}

.panel-status {
  flex-shrink: 0;
  padding: 8px 12px;
  border-radius: 10px;
  font-size: 1.28rem;
  font-weight: 800;
}

.status-green {
  background: #ddf8e4;
  color: #39a95b;
}

.status-blue {
  background: #dce7ff;
  color: #3a6fe8;
}

.status-purple {
  background: #efe3ff;
  color: #8658e7;
}

@media (max-width: 1024px) {
  .capability-layout {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .core-capability-section {
    padding: 72px 18px;
  }

  .tab-button {
    min-width: 100%;
  }

  .panel-row {
    padding: 18px 20px;
  }
}
</style>
