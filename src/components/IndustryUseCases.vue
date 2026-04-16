<template>
  <section class="industry-use-cases">
    <div class="tab-navigation">
      <button type="button" class="tab" :class="{ active: activeTab === 'cases' }" @click="activeTab = 'cases'">{{ t('industry.tabs.cases') }}</button>
      <button type="button" class="tab" :class="{ active: activeTab === 'advantages' }" @click="activeTab = 'advantages'">{{ t('industry.tabs.advantages') }}</button>
      <button type="button" class="tab" :class="{ active: activeTab === 'comparison' }" @click="activeTab = 'comparison'">{{ t('industry.tabs.comparison') }}</button>
    </div>

    <div class="tab-content">
      <div v-if="activeTab === 'cases'" class="content-section">
        <div class="section-intro">
          <h2 class="section-title">{{ t('industry.cases.title') }}</h2>
          <p class="section-description">
            {{ t('industry.cases.description') }}
          </p>
        </div>

        <div class="case-container">
          <div class="case-card" v-for="caseItem in caseItems" :key="caseItem.title">
            <div class="case-header">
              <div class="case-icon">
                <i :class="caseItem.iconClass"></i>
              </div>
              <h3 class="case-title">{{ caseItem.title }}</h3>
            </div>
            <p class="case-industry"><strong>{{ t('industry.cases.industryLabel') }}：</strong>{{ caseItem.industry }}</p>
            <div class="case-content">
              <h4>{{ t('industry.cases.scenarioTitle') }}</h4>
              <div class="use-case-text">
                <ul class="bullet-points">
                  <li v-for="point in caseItem.points" :key="point.title">
                    <strong>{{ point.title }}：</strong> {{ point.description }}
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div v-if="activeTab === 'advantages'" class="content-section">
        <div class="section-intro">
          <h2 class="section-title">{{ t('industry.advantages.title') }}</h2>
          <p class="section-description">
            {{ t('industry.advantages.description') }}
          </p>
        </div>

        <div class="advantages-grid">
          <div class="advantage-card" v-for="item in advantageItems" :key="item.title">
            <div class="advantage-icon">
              <i :class="item.iconClass"></i>
            </div>
            <h3>{{ item.title }}</h3>
            <p>{{ item.description }}</p>
          </div>
        </div>
      </div>

      <div v-if="activeTab === 'comparison'" class="content-section">
        <div class="section-intro">
          <h2 class="section-title">{{ t('industry.comparison.title') }}</h2>
          <p class="section-description">
            {{ t('industry.comparison.description') }}
          </p>
        </div>

        <div class="limitation-container">
          <div class="limitation-card" v-for="item in comparisonItems" :key="item.title">
            <h3 class="limitation-title">{{ item.title }}</h3>
            <div class="comparison-content">
              <div class="comparison-item problem">
                <h4>{{ t('industry.comparison.problemTitle') }}</h4>
                <p>{{ item.problem }}</p>
              </div>
              <div class="comparison-item solution">
                <h4>{{ t('industry.comparison.solutionTitle') }}</h4>
                <p>{{ item.solution }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="industry-cta">
      <h3>{{ t('industry.cta.title') }}</h3>
      <p>{{ t('industry.cta.description') }}</p>
      <button type="button" class="cta-button" @click="goToContact">{{ t('industry.cta.button') }}</button>
    </div>
  </section>
</template>

<script>
export default {
  name: 'IndustryUseCases',
  data() {
    return {
      activeTab: 'cases',
    };
  },
  computed: {
    caseItems() {
      return this.tm('industry.cases.items');
    },
    advantageItems() {
      return this.tm('industry.advantages.items');
    },
    comparisonItems() {
      return this.tm('industry.comparison.items');
    },
  },
  methods: {
    goToContact() {
      this.$router.push({ path: '/contact', query: { section: 'contact-form' } });
    },
  },
};
</script>

<style scoped>
.industry-use-cases {
  width: 100%;
  max-width: 100%;
  margin: 0 auto;
  color: #333333;
  box-sizing: border-box;
  overflow-x: hidden;
}

.tab-navigation {
  display: flex;
  justify-content: center;
  margin-bottom: calc(4vw + 30px);
  position: relative;
}

.tab-navigation::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: -100%;
  width: 300%;
  height: 1px;
  background-color: #e5e7eb;
  z-index: 1;
}

.tab {
  padding: calc(1vw + 10px) calc(2vw + 20px);
  cursor: pointer;
  font-size: clamp(1.6rem, 2.4vw, 2.4rem);
  position: relative;
  color: #666666;
  transition: all 0.3s;
  z-index: 2;
  border: none;
  background: transparent;
}

.tab.active {
  color: #333333;
  font-weight: 600;
}

.tab.active:after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, #6366f1, #a855f7);
  z-index: 2;
}

.tab:hover {
  color: #333333;
}

.section-intro {
  text-align: center;
  margin-bottom: calc(3vw + 30px);
}

.section-title {
  font-size: clamp(2.5rem, 4.4vw, 4.4rem);
  margin-bottom: calc(1vw + 10px);
  color: #333333;
}

.section-description {
  font-size: clamp(1.4rem, 2.2vw, 2.2rem);
  line-height: 1.6;
  color: #666666;
  max-width: min(90vw, 900px);
  margin: 0 auto;
  text-align: left;
}

.case-container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: calc(2vw + 10px);
  margin-top: calc(2.5vw + 25px);
}

.case-card {
  background-color: #ffffff;
  border-radius: clamp(8px, 1vw, 12px);
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  display: flex;
  flex-direction: column;
  position: relative;
  border: 1px solid #f0f0f0;
  height: 100%;
  min-height: clamp(520px, 60vh, 660px);
}

.case-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 12px 40px rgba(74, 222, 128, 0.15);
}

.case-header {
  padding: calc(1vw + 10px) calc(1.5vw + 10px);
  background: linear-gradient(90deg, #2563eb, #0891b2);
  display: flex;
  align-items: center;
  gap: calc(0.8vw + 7px);
}

.case-icon {
  width: clamp(35px, 5vw, 50px);
  height: clamp(35px, 5vw, 50px);
  background: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: clamp(1.5rem, 2vw, 2rem);
  color: white;
}

.case-title {
  font-size: clamp(1.6rem, 2.4vw, 2.4rem);
  color: #ffffff;
  margin: 0;
}

.case-industry {
  padding: 0 calc(1.5vw + 10px);
  margin: calc(1vw + 10px) 0;
  font-size: clamp(1.1rem, 1.6vw, 1.6rem);
  color: #666666;
  text-align: left;
}

.case-content {
  padding: 0 calc(1.5vw + 10px) calc(1.5vw + 10px);
  flex-grow: 1;
  display: flex;
  flex-direction: column;
}

.case-content h4 {
  font-size: clamp(1.4rem, 2vw, 2rem);
  margin: 0 0 calc(1vw + 10px) 0;
  color: #2563eb;
  border-bottom: 1px solid #e5e7eb;
  padding-bottom: calc(0.5vw + 5px);
  text-align: left;
  font-weight: 600;
}

.advantages-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: calc(2vw + 20px);
  margin-top: calc(2.5vw + 25px);
}

.advantage-card {
  background-color: #ffffff;
  padding: calc(2vw + 20px);
  border-radius: clamp(8px, 1vw, 12px);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  text-align: left;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  position: relative;
  overflow: hidden;
  border: 1px solid #f0f0f0;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.advantage-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 12px 40px rgba(74, 222, 128, 0.15);
}

.advantage-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 4px;
  background: linear-gradient(90deg, #2563eb, #0891b2);
}

.advantage-icon {
  font-size: clamp(2.5rem, 4vw, 4rem);
  color: #2563eb;
  margin-bottom: calc(1.5vw + 15px);
}

.advantage-card h3 {
  margin-bottom: calc(1vw + 10px);
  color: #333333;
  font-size: clamp(1.8rem, 2.6vw, 2.6rem);
}

.advantage-card p {
  color: #666666;
  line-height: 1.6;
  font-size: clamp(1.3rem, 2vw, 2rem);
}

.limitation-container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: calc(2vw + 20px);
}

.limitation-card {
  background-color: #ffffff;
  border-radius: clamp(8px, 1vw, 12px);
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  border: 1px solid #f0f0f0;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.limitation-title {
  padding: calc(1.5vw + 15px);
  margin: 0;
  font-size: clamp(1.8rem, 2.8vw, 2.8rem);
  color: #ffffff;
  background: linear-gradient(90deg, #2563eb, #0891b2);
}

.comparison-content {
  padding: calc(1.5vw + 15px);
  display: flex;
  flex-direction: column;
  gap: calc(1.5vw + 15px);
  flex: 1;
  text-align: left;
}

.comparison-item {
  padding: calc(1vw + 10px);
  border-radius: clamp(6px, 0.8vw, 8px);
  flex: 1;
  display: flex;
  flex-direction: column;
}

.comparison-item.problem {
  background-color: #f8fafc;
  border-left: 3px solid #2563eb;
}

.comparison-item.solution {
  background-color: #f0fdf4;
  border-left: 3px solid #0891b2;
}

.comparison-item h4 {
  font-size: clamp(1.5rem, 2.2vw, 2.2rem);
  margin-bottom: calc(0.8vw + 7px);
  color: #333333;
}

.comparison-item p {
  font-size: clamp(1.2rem, 1.8vw, 1.8rem);
  color: #666666;
  line-height: 1.6;
  margin: 0;
  word-wrap: break-word;
  overflow-wrap: break-word;
  flex: 1;
}

.use-case-text {
  font-size: clamp(1.1rem, 1.6vw, 1.6rem);
  color: #444444;
  line-height: 1.5;
  text-align: left;
  letter-spacing: 0.02em;
  background-color: #f9fafb;
  padding: calc(1vw + 10px);
  border-radius: clamp(6px, 1vw, 10px);
  box-shadow: inset 0 0 5px rgba(0,0,0,0.05);
  border-left: 4px solid #2563eb;
  margin-top: calc(0.5vw + 5px);
  flex-grow: 1;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
}

.bullet-points {
  list-style: none;
  padding: 0;
  margin: 0;
  text-align: left;
  display: flex;
  flex-direction: column;
  height: 100%;
  justify-content: space-between;
}

.bullet-points li {
  position: relative;
  padding-left: calc(1vw + 8px);
  margin-bottom: calc(1vw + 10px);
  font-size: clamp(1.1rem, 1.5vw, 1.5rem);
  line-height: 1.5;
  color: #666666;
}

.bullet-points li:last-child {
  margin-bottom: 0;
}

.bullet-points li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 8px;
  width: 6px;
  height: 6px;
  background: linear-gradient(to right, #9c5cff, #ff72b1);
  border-radius: 50%;
}

.bullet-points li strong {
  color: #333333;
  font-weight: 600;
  display: block;
  margin-bottom: calc(0.2vw + 3px);
  font-size: clamp(1.1rem, 1.5vw, 1.5rem);
}

.industry-cta {
  margin-top: clamp(48px, 6vw, 72px);
  padding: clamp(32px, 4vw, 44px);
  border-radius: 24px;
  background: linear-gradient(180deg, #f8fbff 0%, #eef5ff 100%);
  border: 1px solid #dce8fb;
  text-align: center;
}

.industry-cta h3 {
  margin: 0 0 12px;
  font-size: clamp(2.4rem, 3vw, 3.4rem);
  color: #0f172a;
}

.industry-cta p {
  max-width: 720px;
  margin: 0 auto 22px;
  font-size: clamp(1.5rem, 1.8vw, 1.82rem);
  line-height: 1.8;
  color: #64748b;
  font-weight: 600;
}

.cta-button {
  min-width: 148px;
  min-height: 54px;
  padding: 0 24px;
  border: none;
  border-radius: 999px;
  background: linear-gradient(90deg, #3e74f8, #6a4df3);
  color: #ffffff;
  font-size: 1.58rem;
  font-weight: 800;
  cursor: pointer;
}

@media (max-width: 1400px) {
  .case-container,
  .advantages-grid,
  .limitation-container {
    gap: calc(1.5vw + 10px);
  }

  .case-card {
    min-height: clamp(400px, 50vh, 600px);
  }
}

@media (max-width: 1200px) {
  .case-container,
  .advantages-grid,
  .limitation-container {
    grid-template-columns: repeat(2, 1fr);
    gap: calc(2vw + 10px);
  }

  .case-card {
    min-height: clamp(350px, 45vh, 550px);
  }

  .tab-navigation {
    margin-bottom: calc(3vw + 20px);
  }

  .section-intro {
    margin-bottom: calc(2.5vw + 25px);
  }
}

@media (max-width: 768px) {
  .tab {
    padding: calc(0.8vw + 7px) calc(1.2vw + 10px);
    font-size: clamp(1.4rem, 1.8vw, 1.8rem);
  }

  .section-title {
    font-size: clamp(2.2rem, 3.2vw, 3.2rem);
  }

  .section-description {
    font-size: clamp(1.2rem, 1.8vw, 1.8rem);
  }

  .case-container,
  .advantages-grid,
  .limitation-container {
    grid-template-columns: 1fr;
    gap: calc(1.5vw + 15px);
  }

  .case-card {
    min-height: auto;
  }

  .limitation-title {
    font-size: clamp(1.6rem, 2.4vw, 2.4rem);
    padding: calc(1vw + 10px);
  }

  .comparison-item h4 {
    font-size: clamp(1.4rem, 2vw, 2rem);
  }

  .comparison-item p {
    font-size: clamp(1.1rem, 1.6vw, 1.6rem);
  }

  .advantage-card h3 {
    font-size: clamp(1.6rem, 2.2vw, 2.2rem);
  }
}
</style>
