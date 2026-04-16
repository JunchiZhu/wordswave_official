<template>
  <div class="company-page">
    <Header :isHover="false" />
    <PageIntroHero
      :badge="t('company.page.badge')"
      :title="t('company.page.title')"
      :description="t('company.page.description')"
    />

    <section class="company-content">
      <div class="content-container">
        <AboutUs />
      </div>
    </section>

    <Footer />
  </div>
</template>

<script>
import HomeHeader from '@/components/HomeHeader.vue';
import HomeFooter from '@/components/HomeFooter.vue';
import AboutUs from '@/components/AboutUs.vue';
import PageIntroHero from '@/components/PageIntroHero.vue';

export default {
  components: {
    Header: HomeHeader,
    Footer: HomeFooter,
    AboutUs,
    PageIntroHero,
  },
};
</script>

<style scoped>
.company-page {
  width: 100%;
  color: #333333;
  background-color: #ffffff;
  overflow-x: hidden;
}

.company-content {
  background-color: #ffffff;
  width: 100%;
  position: relative;
  padding: 0 3vw clamp(80px, 8vw, 110px);
  z-index: 2;
}

.content-container {
  max-width: min(94vw, 1400px);
  margin: 0 auto;
}

@media (max-width: 768px) {
  .company-content {
    padding: 0 18px 72px;
  }
}
</style>
