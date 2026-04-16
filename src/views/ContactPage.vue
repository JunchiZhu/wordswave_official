<template>
  <div class="contact-page">
    <Header :isHover="false" />
    <PageIntroHero
      :badge="t('contact.page.badge')"
      :title="t('contact.page.title')"
      :description="t('contact.page.description')"
    />

    <section class="contact-content">
      <div class="content-container">
        <ContactHero />
      </div>
    </section>

    <Footer />
  </div>
</template>

<script>
import HomeHeader from '@/components/HomeHeader.vue';
import HomeFooter from '@/components/HomeFooter.vue';
import ContactHero from '@/components/ContactHero.vue';
import PageIntroHero from '@/components/PageIntroHero.vue';

export default {
  components: {
    Header: HomeHeader,
    Footer: HomeFooter,
    ContactHero,
    PageIntroHero,
  },
};
</script>

<style scoped>
.contact-page {
  width: 100%;
  color: #333333;
  background-color: #ffffff;
  overflow-x: hidden;
}

.contact-content {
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
  .contact-content {
    padding: 0 18px 72px;
  }
}
</style>
