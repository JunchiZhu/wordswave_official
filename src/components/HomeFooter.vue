<template>
  <footer
      class="footer"
      :style="{ top: `${Math.max(heroHeight - scrollY, 0)}px` }"
  >
    <div class="footer-content">
      <div class="footer-brand">
        <h2>WordsWave</h2>
        <p>{{ t('footer.brandDescription') }}</p>
      </div>

      <div class="footer-columns">
        <div class="footer-column">
          <h3>{{ t('footer.navigationTitle') }}</h3>
          <router-link to="/software">{{ t('nav.software') }}</router-link>
          <router-link to="/industry">{{ t('nav.industry') }}</router-link>
          <router-link to="/services">{{ t('nav.services') }}</router-link>
          <router-link to="/company">{{ t('nav.company') }}</router-link>
        </div>

        <div class="footer-column">
          <h3>{{ t('footer.contactTitle') }}</h3>
          <a href="mailto:ywt000818@gmail.com">ywt000818@gmail.com</a>
          <a href="tel:13837162619">13837162619</a>
          <p>{{ t('footer.address') }}</p>
        </div>

        <div class="footer-column">
          <h3>{{ t('footer.nextTitle') }}</h3>
          <router-link to="/contact">{{ t('nav.contact') }}</router-link>
          <router-link to="/contact?section=contact-form">{{ t('footer.submitRequest') }}</router-link>
        </div>
      </div>

      <div class="footer-bottom">
        <p>{{ t('footer.copyright') }}</p>
      </div>
    </div>
  </footer>
</template>

<script>
export default {
  name: 'FooterSection',
  props: {
    scrollY: Number,
    heroHeight: Number,
  },
};
</script>

<style scoped>
.footer {
  background: #0f172a;
  color: #e2e8f0;
  box-sizing: border-box;
  z-index: 2;
  position: relative;
  width: 100%;
  padding: 0 24px;
}

.footer-content {
  max-width: 1180px;
  margin: 0 auto;
  padding: 56px 0 28px;
}

.footer-brand {
  max-width: 540px;
  margin-bottom: 36px;
}

.footer-brand h2 {
  margin: 0 0 14px;
  font-size: clamp(2.2rem, 2.8vw, 3rem);
  color: #ffffff;
}

.footer-brand p {
  margin: 0;
  font-size: clamp(1.45rem, 1.55vw, 1.7rem);
  line-height: 1.8;
  color: #94a3b8;
  font-weight: 600;
}

.footer-columns {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 28px;
  padding: 28px 0 34px;
  border-top: 1px solid rgba(148, 163, 184, 0.22);
  border-bottom: 1px solid rgba(148, 163, 184, 0.22);
}

.footer-column {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.footer-column h3 {
  margin: 0 0 4px;
  font-size: 1.5rem;
  color: #f8fafc;
  font-weight: 800;
  letter-spacing: 0.02em;
}

.footer-column a,
.footer-column p {
  margin: 0;
  color: #94a3b8;
  text-decoration: none;
  font-size: clamp(1.35rem, 1.45vw, 1.55rem);
  line-height: 1.8;
  transition: color 0.2s ease;
}

.footer-column a:hover {
  color: #ffffff;
}

.footer-bottom {
  padding-top: 20px;
}

.footer-bottom p {
  margin: 0;
  font-size: 1.3rem;
  line-height: 1.7;
  color: #64748b;
}

@media (max-width: 768px) {
  .footer {
    padding: 0 18px;
  }

  .footer-content {
    padding: 48px 0 24px;
  }

  .footer-columns {
    grid-template-columns: 1fr;
    gap: 24px;
  }
}
</style>
