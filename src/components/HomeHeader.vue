<template>
  <header
      :class="[
      'header',
      { hovered: hover && isHover, 'page1-header': isHover, 'page2-header': !isHover },
      { hidden: !headerVisible }
    ]"
      @mouseenter="isHover && (hover = true)"
      @mouseleave="isHover && (hover = false)"
  >
    <router-link to="/" class="logo">
      <img :src="logoSrc" alt="WordsWave Logo" class="logo-image" />
      <h2>WordsWave</h2>
    </router-link>

    <div class="header-actions">
      <nav class="desktop-nav">
        <div class="desktop-nav-links">
          <div
              v-for="(item, index) in navItems"
              :key="index"
              class="nav-link-wrapper"
          >
            <router-link
                :to="item.path"
                :class="['nav-link', { 'contact-link': item.isCta }]"
            >
              {{ item.text }}
            </router-link>
          </div>
        </div>
      </nav>

      <button
          type="button"
          class="language-toggle"
          :aria-label="t('common.switchLanguage')"
          @click="toggleLocale"
      >
        {{ t('common.languageButton') }}
      </button>

      <button
          type="button"
          class="mobile-menu"
          :aria-label="t('nav.openMenu')"
          @click="toggleMobileMenu"
      >
        <span class="hamburger"></span>
      </button>
    </div>

    <div :class="['slide-menu', { active: isMobileMenuVisible }]">
      <div class="slide-menu-top">
        <button
            type="button"
            class="language-toggle mobile-language-toggle"
            :aria-label="t('common.switchLanguage')"
            @click="toggleLocale"
        >
          {{ t('common.languageButton') }}
        </button>

        <button type="button" class="close-button" @click="toggleMobileMenu">&times;</button>
      </div>

      <router-link
          v-for="(item, index) in navItems"
          :key="index"
          :to="item.path"
          class="slide-link"
          @click="toggleMobileMenu"
      >
        {{ item.text }}
      </router-link>
    </div>
  </header>
</template>

<script>
import logoImage from '@/assets/logo.jpg';

export default {
  name: 'AppHeader',
  props: {
    isHover: {
      type: Boolean,
      default: true,
    },
  },
  data() {
    return {
      logoSrc: logoImage,
      hover: false,
      scrollingUp: false,
      isMobileMenuVisible: false,
      headerVisible: true,
      lastScrollY: 0,
    };
  },
  computed: {
    navItems() {
      return [
        { text: this.t('nav.software'), path: '/software' },
        { text: this.t('nav.industry'), path: '/industry' },
        { text: this.t('nav.services'), path: '/services' },
        { text: this.t('nav.company'), path: '/company' },
        { text: this.t('nav.contact'), path: '/contact', isCta: true },
      ];
    },
  },
  methods: {
    handleScroll() {
      const currentScrollY = window.scrollY;

      if (currentScrollY === 0) {
        this.scrollingUp = false;
        this.headerVisible = true;
      } else if (currentScrollY > this.lastScrollY) {
        this.headerVisible = false;
        this.scrollingUp = false;
      } else {
        this.headerVisible = true;
        this.scrollingUp = true;
      }

      this.lastScrollY = currentScrollY;
    },
    toggleMobileMenu() {
      this.isMobileMenuVisible = !this.isMobileMenuVisible;
    },
    handleResize() {
      if (window.innerWidth > 1000) {
        this.isMobileMenuVisible = false;
      }
    },
  },
  mounted() {
    window.addEventListener('scroll', this.handleScroll);
    window.addEventListener('resize', this.handleResize);
  },
  beforeUnmount() {
    window.removeEventListener('scroll', this.handleScroll);
    window.removeEventListener('resize', this.handleResize);
  },
};
</script>

<style scoped>
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: clamp(10px, 2vh, 25px) clamp(15px, 3vw, 60px);
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: clamp(50px, 10vh, 90px);
  z-index: 1000;
  transition: all 0.3s ease;
  box-sizing: border-box;
}

.header.hidden {
  top: -10vh;
}

.page1-header {
  background-color: rgba(5, 9, 18, 0.76);
  backdrop-filter: blur(18px);
  color: white;
}

.page1-header.hovered {
  background-color: rgba(255, 255, 255, 0.96);
  color: black;
}

.page1-header .nav-link,
.page1-header .contact-link,
.page1-header .logo h2 {
  color: white;
}

.page1-header.hovered .nav-link,
.page1-header.hovered .contact-link,
.page1-header.hovered .logo h2 {
  color: black;
}

.page2-header {
  background-color: rgba(255, 255, 255, 0.96);
  backdrop-filter: blur(14px);
  color: black;
}

.page2-header .nav-link,
.page2-header .contact-link,
.page2-header .logo h2 {
  color: black;
}

.logo {
  display: flex;
  align-items: center;
  gap: clamp(10px, 1.2vw, 16px);
  flex-shrink: 0;
  text-decoration: none;
}

.logo-image {
  width: clamp(40px, 4.8vh, 56px);
  height: clamp(40px, 4.8vh, 56px);
  object-fit: cover;
  border-radius: 14px;
}

.logo h2 {
  margin: 0;
  font-size: clamp(1.2rem, 2vh, 2.5rem);
  white-space: nowrap;
  color: white;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 14px;
}

.desktop-nav {
  display: flex;
  justify-content: flex-end;
}

.desktop-nav-links {
  display: flex;
  gap: clamp(10px, 2.5vw, 50px);
  margin-left: auto;
}

.nav-link,
.contact-link {
  font-size: clamp(0.9rem, 1.6vh, 1.8rem);
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  color: inherit;
  transition: color 0.3s ease, background-color 0.3s ease, border-color 0.3s ease;
  white-space: nowrap;
  text-decoration: none;
  position: relative;
}

.nav-link:not(.contact-link)::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0;
  height: 2px;
  background-color: currentColor;
  transition: width 0.3s ease;
}

.nav-link:not(.contact-link):hover::after {
  width: 100%;
}

.contact-link {
  font-size: clamp(1rem, 1.9vh, 2rem);
  padding: clamp(5px, 1vh, 15px) clamp(10px, 2vw, 30px);
  height: clamp(30px, 4.5vh, 60px);
  border: 1px solid rgba(255, 255, 255, 0.45);
  border-radius: 999px;
  font-weight: 700;
  background: rgba(255, 255, 255, 0.08);
}

.page1-header.hovered .contact-link,
.page2-header .contact-link {
  border-color: rgba(15, 23, 42, 0.14);
  background: rgba(15, 23, 42, 0.02);
}

.contact-link:hover {
  background-color: #0f172a;
  color: white !important;
  border-color: #0f172a;
}

.language-toggle {
  min-width: 64px;
  height: clamp(34px, 4.2vh, 44px);
  padding: 0 14px;
  border-radius: 999px;
  border: 1px solid rgba(148, 163, 184, 0.32);
  background: rgba(255, 255, 255, 0.08);
  color: inherit;
  font-size: 1.4rem;
  font-weight: 800;
  cursor: pointer;
  transition: background-color 0.24s ease, border-color 0.24s ease, color 0.24s ease;
}

.page2-header .language-toggle,
.page1-header.hovered .language-toggle {
  color: #0f172a;
  background: #ffffff;
}

.language-toggle:hover {
  border-color: #3e72e8;
  color: #3e72e8;
}

.mobile-menu {
  display: none;
  width: 42px;
  height: 42px;
  padding: 0;
  border: none;
  background: transparent;
  color: inherit;
  cursor: pointer;
}

.hamburger,
.hamburger::before,
.hamburger::after {
  display: block;
  width: 28px;
  height: 2px;
  background-color: currentColor;
  transition: all 0.3s ease;
}

.hamburger {
  position: relative;
  margin: 0 auto;
}

.hamburger::before,
.hamburger::after {
  content: '';
  position: absolute;
  left: 0;
}

.hamburger::before {
  top: -8px;
}

.hamburger::after {
  top: 8px;
}

.slide-menu {
  position: fixed;
  top: 0;
  left: 100%;
  width: 100vw;
  height: 100vh;
  background-color: white;
  color: black;
  transition: left 0.3s ease;
  z-index: 999;
}

.slide-menu.active {
  left: 0;
}

.slide-menu-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 20px 0;
}

.mobile-language-toggle {
  color: #0f172a;
  background: #f8fafc;
}

.slide-link {
  display: block;
  padding: 5vw;
  font-size: 5vw;
  text-align: center;
  color: black;
  text-decoration: none;
  border-bottom: 0.1vh solid #ddd;
}

.slide-link:last-child {
  border-bottom: none;
}

.close-button {
  border: none;
  background: transparent;
  font-size: 3rem;
  color: black;
  cursor: pointer;
}

@media (max-width: 1000px) {
  .desktop-nav {
    display: none;
  }

  .mobile-menu {
    display: block;
  }

  .header-actions {
    gap: 10px;
  }

  .logo-image {
    width: 42px;
    height: 42px;
  }
}
</style>
