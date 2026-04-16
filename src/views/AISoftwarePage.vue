<template>
  <div class="software-page">
    <Header :isHover="false" />

    <section class="software-content">
      <div class="content-container">
        <SoftwareIntroduction />
      </div>
    </section>

    <Footer />
  </div>
</template>

<script>
import HomeHeader from '@/components/HomeHeader.vue'
import HomeFooter from '@/components/HomeFooter.vue';
import SoftwareIntroduction from '@/components/SoftwareIntroduction.vue'

export default {
  components: {
    Header: HomeHeader,
    Footer: HomeFooter,
    SoftwareIntroduction,
  },
}
</script>

<style scoped>
.software-page {
  width: 100%;
  color: #333333;
  background-color: #ffffff;
  overflow-x: hidden;
}

.software-content {
  background-color: #ffffff;
  width: 100%;
  position: relative;
  padding: clamp(132px, 14vw, 168px) 3vw clamp(80px, 8vw, 110px);
  z-index: 2;
}

.content-container {
  max-width: min(94vw, 1400px);
  margin: 0 auto;
}

@media (max-width: 768px) {
  .software-content {
    padding: 110px 18px 72px;
  }
}
</style>
