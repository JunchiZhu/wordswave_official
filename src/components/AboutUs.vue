<template>
  <section class="about-us-container">
    <div class="content-container">
      <div class="tab-navigation">
        <button type="button" class="tab" :class="{ active: activeTab === 'who' }" @click="activeTab = 'who'">{{ t('company.tabs.who') }}</button>
        <button type="button" class="tab" :class="{ active: activeTab === 'mission' }" @click="activeTab = 'mission'">{{ t('company.tabs.mission') }}</button>
        <button type="button" class="tab" :class="{ active: activeTab === 'why' }" @click="activeTab = 'why'">{{ t('company.tabs.why') }}</button>
      </div>

      <div class="tab-content">
        <div v-if="activeTab === 'who'" class="content-section company-intro">
          <div class="content-grid">
            <div class="text-content">
              <h2 class="section-title">{{ companyInfo.name }}</h2>
              <h3 class="company-alias">{{ companyInfo.chineseName }} ({{ companyInfo.englishName }})</h3>
              <p class="vision">{{ companyInfo.vision }}</p>
              <p class="description">{{ companyInfo.software }}</p>
              <div class="company-points">
                <span v-for="point in companyInfo.points" :key="point">{{ point }}</span>
              </div>
            </div>
            <div class="image-content">
              <img src="@/assets/company/office.jpg" :alt="companyInfo.officeAlt" />
            </div>
          </div>
        </div>

        <div v-if="activeTab === 'mission'" class="content-section mission">
          <div class="mission-intro">
            <h2 class="section-title">{{ t('company.mission.title') }}</h2>
            <p class="mission-description">
              {{ t('company.mission.description') }}
            </p>
          </div>

          <div class="feature-layout">
            <div
              v-for="(section, index) in missionSections"
              :key="section.title"
              class="feature-row"
              :class="{ reverse: index % 2 === 1 }"
            >
              <div class="feature-text">
                <div class="feature-title">
                  <h3 class="feature-heading">{{ section.title }}</h3>
                </div>
                <p class="feature-summary">
                  {{ section.summary }}
                </p>
              </div>
              <div class="feature-card">
                <div class="feature-content">
                  <p class="feature-description">
                    {{ section.detail }}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div v-if="activeTab === 'why'" class="content-section why-us">
          <h2 class="section-title">{{ t('company.why.title') }}</h2>
          <div class="advantages-grid">
            <div class="advantage-card" v-for="item in whyItems" :key="item.title">
              <div class="advantage-icon">
                <i :class="item.iconClass"></i>
              </div>
              <h3>{{ item.title }}</h3>
              <p>{{ item.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'AboutUs',
  data() {
    return {
      activeTab: 'who',
    };
  },
  computed: {
    companyInfo() {
      return this.tm('company.companyInfo');
    },
    missionSections() {
      return this.tm('company.mission.sections');
    },
    whyItems() {
      return this.tm('company.why.items');
    },
  },
};
</script>

<style scoped>
.about-us-container {
  width: 100%;
  max-width: 100%;
  color: #333333;
  background-color: #ffffff;
  overflow-x: hidden;
}

.content-container {
  width: 100%;
}

.tab-navigation {
  display: flex;
  justify-content: center;
  margin-bottom: calc(4vw + 10px);
  position: relative;
}

.tab-navigation::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: -100vw;
  right: -100vw;
  height: 1px;
  background-color: #e5e7eb;
  z-index: 1;
}

.tab {
  padding: calc(1vw + 10px) calc(2vw + 15px);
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
  color: #2563eb;
  font-weight: 600;
}

.tab.active:after {
  content: '';
  position: absolute;
  bottom: -1px;
  left: 0;
  width: 100%;
  height: 3px;
  background: linear-gradient(90deg, #2563eb, #0891b2);
  z-index: 2;
}

.tab:hover {
  color: #2563eb;
}

.content-section {
  margin-bottom: calc(5vw + 30px);
}

.section-title {
  font-size: clamp(2.8rem, 4.4vw, 4.4rem);
  margin-bottom: calc(2vw + 20px);
  color: #1f2937;
}

.content-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: calc(3vw + 20px);
  align-items: center;
}

.text-content {
  text-align: left;
}

.company-alias {
  font-size: clamp(2rem, 3vw, 3rem);
  color: #4b5563;
  margin-bottom: calc(1.5vw + 15px);
}

.vision {
  font-size: clamp(1.8rem, 2.6vw, 2.6rem);
  color: #2563eb;
  margin-bottom: calc(1.5vw + 15px);
  font-weight: 600;
}

.description {
  font-size: clamp(1.4rem, 2.2vw, 2.2rem);
  line-height: 1.75;
  color: #4b5563;
}

.company-points {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 24px;
}

.company-points span {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 36px;
  padding: 0 14px;
  border-radius: 999px;
  background: #eff6ff;
  color: #2563eb;
  font-size: 1.35rem;
  font-weight: 700;
}

.image-content img {
  width: 100%;
  border-radius: clamp(8px, 1vw, 12px);
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.1);
}

.mission-intro {
  margin-bottom: calc(4vw + 30px);
  text-align: center;
}

.mission-description {
  font-size: clamp(1.4rem, 2.2vw, 2.2rem);
  line-height: 1.6;
  color: #4b5563;
  max-width: min(90vw, 900px);
  margin: 0 auto;
}

.feature-layout {
  display: flex;
  flex-direction: column;
  gap: calc(5vw + 30px);
}

.feature-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: calc(4vw + 20px);
  align-items: center;
}

.feature-row.reverse {
  direction: rtl;
  gap: calc(5vw + 20px);
}

.feature-row.reverse > * {
  direction: ltr;
}

.feature-text {
  text-align: left;
}

.feature-title::before {
  content: '';
  position: absolute;
  left: -60px;
  top: 50%;
  transform: translateY(-50%);
  width: 40px;
  height: 200%;
  background: linear-gradient(to bottom, transparent, #2563eb, transparent);
  border-radius: 4px;
}

.feature-title {
  margin-bottom: calc(1.5vw + 15px);
  position: relative;
  display: inline-block;
}

.feature-heading {
  font-size: clamp(2.4rem, 3.6vw, 3.6rem);
  color: #2563eb;
  margin-bottom: 0;
  position: relative;
}

.feature-summary {
  font-size: clamp(1.4rem, 2.2vw, 2.2rem);
  line-height: 1.6;
  color: #4b5563;
  margin-top: calc(1vw + 10px);
}

.feature-card {
  width: 100%;
}

.feature-content {
  background-color: #ffffff;
  padding: calc(2vw + 20px);
  border-radius: clamp(8px, 1vw, 12px);
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.1);
  position: relative;
  overflow: hidden;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  border: 1px solid #e5e7eb;
}

.feature-content:hover {
  transform: translateY(-10px);
  box-shadow: 0 12px 40px rgba(37, 99, 235, 0.1);
}

.feature-content::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 4px;
  background: linear-gradient(90deg, #2563eb, #0891b2);
}

.feature-description {
  font-size: clamp(1.4rem, 2.2vw, 2.2rem);
  line-height: 1.6;
  color: #4b5563;
  margin: 0;
  text-align: left;
}

.advantages-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: calc(2vw + 20px);
  margin-top: calc(2.5vw + 25px);
}

.advantage-card {
  background-color: #ffffff;
  padding: calc(2vw + 20px);
  border-radius: clamp(8px, 1vw, 12px);
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.1);
  text-align: left;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  position: relative;
  overflow: hidden;
  border: 1px solid #e5e7eb;
}

.advantage-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 12px 40px rgba(37, 99, 235, 0.1);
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
  color: #1f2937;
  font-size: clamp(1.8rem, 2.6vw, 2.6rem);
}

.advantage-card p {
  color: #4b5563;
  line-height: 1.6;
  font-size: clamp(1.3rem, 2vw, 2rem);
}

@media (max-width: 1024px) {
  .feature-title::before {
    left: -40px;
    width: 30px;
  }
}

@media (max-width: 768px) {
  .content-grid {
    grid-template-columns: 1fr;
  }

  .tab {
    padding: calc(0.8vw + 7px) calc(1.2vw + 10px);
    font-size: clamp(1.4rem, 1.8vw, 1.8rem);
  }

  .section-title {
    font-size: clamp(2.4rem, 3.6vw, 3.6rem);
  }

  .company-alias {
    font-size: clamp(1.8rem, 2.6vw, 2.6rem);
  }

  .vision {
    font-size: clamp(1.6rem, 2.4vw, 2.4rem);
  }

  .description {
    font-size: clamp(1.3rem, 2vw, 2rem);
  }

  .advantages-grid {
    grid-template-columns: 1fr;
  }

  .image-content {
    order: -1;
  }

  .mission-description {
    font-size: clamp(1.3rem, 2vw, 2rem);
  }

  .feature-row {
    display: flex;
    flex-direction: column;
    gap: calc(1.5vw + 15px);
  }

  .feature-row.reverse {
    direction: ltr;
  }

  .feature-text {
    text-align: center;
    order: 1;
  }

  .feature-card {
    order: 2;
  }

  .feature-title {
    display: block;
    margin-bottom: calc(1vw + 10px);
  }

  .feature-title::before {
    display: none;
  }

  .feature-heading {
    font-size: clamp(2rem, 2.8vw, 2.8rem);
  }

  .feature-summary {
    font-size: clamp(1.2rem, 1.8vw, 1.8rem);
    margin-bottom: calc(1.5vw + 15px);
  }

  .feature-content {
    padding: calc(1.5vw + 15px);
  }

  .feature-description {
    font-size: clamp(1.2rem, 1.8vw, 1.8rem);
  }
}
</style>
