<template>
  <div class="industry-page">
    <Header :isHover="false" />
    <PageIntroHero
      :badge="t('industry.page.badge')"
      :title="t('industry.page.title')"
      :description="t('industry.page.description')"
    />

    <section class="industry-content">
      <div class="content-container">
        <IndustryUseCases />
      </div>
    </section>

    <Footer />
  </div>
</template>

<script>
import HomeHeader from '@/components/HomeHeader.vue';
import HomeFooter from '@/components/HomeFooter.vue';
import IndustryUseCases from '@/components/IndustryUseCases.vue';
import PageIntroHero from '@/components/PageIntroHero.vue';

export default {
  components: {
    IndustryUseCases,
    Header: HomeHeader,
    Footer: HomeFooter,
    PageIntroHero,
  },
};
</script>

<style scoped>
.industry-page {
  width: 100%;
  color: #333333;
  background-color: #ffffff;
  overflow-x: hidden;
}

.industry-content {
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
  .industry-content {
    padding: 0 18px 72px;
  }
}
</style>
