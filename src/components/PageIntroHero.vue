<template>
  <section class="page-intro-hero">
    <div class="hero-shell">
      <span class="hero-badge">{{ badge }}</span>
      <h1 class="hero-title">{{ title }}</h1>
      <p class="hero-description">{{ description }}</p>
    </div>
  </section>
</template>

<script>
export default {
  name: 'PageIntroHero',
  props: {
    badge: {
      type: String,
      default: '',
    },
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      default: '',
    },
  },
};
</script>

<style scoped>
.page-intro-hero {
  margin-top: 78px;
  padding: clamp(84px, 10vw, 132px) 24px clamp(48px, 5vw, 72px);
  background:
    radial-gradient(circle at top left, rgba(78, 125, 242, 0.12), transparent 28%),
    radial-gradient(circle at top right, rgba(61, 110, 230, 0.08), transparent 26%),
    linear-gradient(180deg, #f8fbff 0%, #ffffff 68%);
}

.hero-shell {
  max-width: 920px;
  margin: 0 auto;
  text-align: center;
}

.hero-badge {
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
  letter-spacing: 0.04em;
}

.hero-title {
  margin: 24px 0 18px;
  font-size: clamp(3.8rem, 5vw, 6rem);
  line-height: 1.08;
  font-weight: 800;
  color: #0f172a;
}

.hero-description {
  max-width: 760px;
  margin: 0 auto;
  font-size: clamp(1.65rem, 1.9vw, 2.1rem);
  line-height: 1.8;
  color: #64748b;
  font-weight: 600;
}

@media (max-width: 768px) {
  .page-intro-hero {
    margin-top: 70px;
    padding: 72px 18px 42px;
  }

  .hero-title {
    margin-top: 20px;
  }
}
</style>
