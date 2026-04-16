<template>
  <section class="contact-wrapper">
    <div class="demo-banner">
      <div class="demo-banner-inner">
        <h2 class="demo-title">{{ t('contact.banner.title') }}</h2>
        <p class="demo-subtitle">{{ t('contact.banner.subtitle') }}</p>
        <button type="button" class="demo-button" @click="scrollToForm">
          {{ t('contact.banner.button') }}
        </button>
      </div>
    </div>

    <div class="contact-body">
      <div
        class="notification"
        role="status"
        aria-live="polite"
        :class="{ show: showNotification, success: notificationSuccess, error: !notificationSuccess }"
      >
        <div class="notification-content">
          <div class="notification-icon">
            <i :class="notificationSuccess ? 'fas fa-check-circle' : 'fas fa-times-circle'"></i>
          </div>
          <div class="notification-message">
            <h4>{{ notificationTitle }}</h4>
            <p>{{ notificationMessage }}</p>
          </div>
          <button
            type="button"
            class="notification-close"
            :aria-label="t('common.close')"
            @click="closeNotification"
          >
            <i class="fas fa-times"></i>
          </button>
        </div>
      </div>

      <div class="contact-grid">
        <div class="contact-info">
          <span class="contact-badge">{{ t('contact.info.badge') }}</span>
          <h3 class="contact-title">{{ t('contact.info.title') }}</h3>
          <p class="contact-description">{{ t('contact.info.description') }}</p>
          <p class="contact-note">{{ t('contact.info.note') }}</p>

          <div class="info-list">
            <div class="info-item">
              <div class="info-icon">📍</div>
              <div class="info-copy">
                <h4>{{ t('contact.info.addressLabel') }}</h4>
                <p>{{ t('contact.info.addressValue') }}</p>
              </div>
            </div>

            <div class="info-item">
              <div class="info-icon">✉️</div>
              <div class="info-copy">
                <h4>{{ t('contact.info.emailLabel') }}</h4>
                <p><a href="mailto:ywt000818@gmail.com">ywt000818@gmail.com</a></p>
              </div>
            </div>

            <div class="info-item">
              <div class="info-icon">📞</div>
              <div class="info-copy">
                <h4>{{ t('contact.info.phoneLabel') }}</h4>
                <p><a href="tel:13837162619">13837162619</a></p>
              </div>
            </div>
          </div>
        </div>

        <div class="contact-form-card" id="contact-form">
          <form @submit.prevent="sendEmail">
            <div class="form-grid">
              <div class="form-group">
                <label for="name">{{ t('contact.form.name') }}</label>
                <input
                  id="name"
                  v-model="form.name"
                  type="text"
                  :placeholder="t('contact.form.namePlaceholder')"
                  required
                />
              </div>

              <div class="form-group">
                <label for="company">{{ t('contact.form.company') }}</label>
                <input
                  id="company"
                  v-model="form.company"
                  type="text"
                  :placeholder="t('contact.form.companyPlaceholder')"
                  required
                />
              </div>

              <div class="form-group">
                <label for="email">{{ t('contact.form.email') }}</label>
                <input
                  id="email"
                  v-model="form.email"
                  type="email"
                  :placeholder="t('contact.form.emailPlaceholder')"
                  required
                />
              </div>

              <div class="form-group">
                <label for="industry">{{ t('contact.form.industry') }}</label>
                <select id="industry" v-model="form.industry" required>
                  <option disabled value="">{{ t('contact.form.industryPlaceholder') }}</option>
                  <option
                    v-for="industry in industryOptions"
                    :key="industry.value"
                    :value="industry.value"
                  >
                    {{ industry.label }}
                  </option>
                </select>
              </div>
            </div>

            <div class="form-group full-width">
              <label for="message">{{ t('contact.form.message') }}</label>
              <textarea
                id="message"
                v-model="form.message"
                rows="5"
                :placeholder="t('contact.form.messagePlaceholder')"
                required
              ></textarea>
            </div>

            <button type="submit" class="submit-button" :disabled="isLoading">
              {{ isLoading ? t('contact.form.submitLoading') : t('contact.form.submitIdle') }}
            </button>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
const INITIAL_FORM = Object.freeze({
  name: '',
  company: '',
  email: '',
  industry: '',
  message: '',
});

export default {
  name: 'ContactHero',
  data() {
    return {
      form: { ...INITIAL_FORM },
      isLoading: false,
      showNotification: false,
      notificationSuccess: true,
      notificationTitle: '',
      notificationMessage: '',
    };
  },
  computed: {
    industryOptions() {
      return this.tm('contact.form.industries');
    },
    selectedIndustryLabel() {
      const selected = this.industryOptions.find((item) => item.value === this.form.industry);
      return selected?.label || this.form.industry;
    },
  },
  mounted() {
    if (this.$route?.query?.section === 'contact-form') {
      this.$nextTick(() => {
        this.scrollToForm();
      });
    }
  },
  methods: {
    resetForm() {
      this.form = { ...INITIAL_FORM };
    },
    scrollToForm() {
      const target = document.getElementById('contact-form');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    },
    async sendEmail() {
      try {
        this.isLoading = true;

        const subject = `${this.t('contact.mail.subjectPrefix')}: ${this.form.company} / ${this.form.name}`;
        const body = [
          `${this.t('contact.mail.fieldLabels.name')}: ${this.form.name}`,
          `${this.t('contact.mail.fieldLabels.company')}: ${this.form.company}`,
          `${this.t('contact.mail.fieldLabels.email')}: ${this.form.email}`,
          `${this.t('contact.mail.fieldLabels.industry')}: ${this.selectedIndustryLabel}`,
          '',
          `${this.t('contact.mail.fieldLabels.message')}:`,
          this.form.message,
        ].join('\n');

        const mailtoLink = `mailto:ywt000818@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

        window.location.href = mailtoLink;

        setTimeout(() => {
          this.showSuccessNotification(
            this.t('contact.notifications.successTitle'),
            this.t('contact.notifications.successMessage')
          );
        }, 300);

        this.resetForm();
      } catch (error) {
        setTimeout(() => {
          this.showErrorNotification(
            this.t('contact.notifications.errorTitle'),
            this.t('contact.notifications.errorMessage')
          );
        }, 300);
      } finally {
        this.isLoading = false;
      }
    },
    showSuccessNotification(title, message) {
      this.notificationTitle = title;
      this.notificationMessage = message;
      this.notificationSuccess = true;
      this.showNotification = true;

      setTimeout(() => {
        this.closeNotification();
      }, 8000);
    },
    showErrorNotification(title, message) {
      this.notificationTitle = title;
      this.notificationMessage = message;
      this.notificationSuccess = false;
      this.showNotification = true;

      setTimeout(() => {
        this.closeNotification();
      }, 8000);
    },
    closeNotification() {
      this.showNotification = false;
    },
  },
};
</script>

<style scoped>
.contact-wrapper {
  width: 100%;
  background: #ffffff;
  color: #0f172a;
}

.demo-banner {
  background: #182235;
  padding: clamp(72px, 9vw, 108px) 24px;
}

.demo-banner-inner {
  max-width: 980px;
  margin: 0 auto;
  text-align: center;
}

.demo-title {
  margin: 0 0 18px;
  font-size: clamp(3.8rem, 5vw, 5.8rem);
  line-height: 1.15;
  font-weight: 800;
  color: #ffffff;
}

.demo-subtitle {
  margin: 0 auto 32px;
  max-width: 760px;
  font-size: clamp(1.7rem, 2vw, 2.2rem);
  line-height: 1.8;
  color: rgba(255, 255, 255, 0.62);
  font-weight: 600;
}

.demo-button {
  min-width: 138px;
  height: 56px;
  border: none;
  border-radius: 14px;
  background: #ffffff;
  color: #3e72e8;
  font-size: 1.7rem;
  font-weight: 800;
  cursor: pointer;
  transition: transform 0.24s ease, box-shadow 0.24s ease;
}

.demo-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 18px 34px rgba(39, 93, 211, 0.18);
}

.contact-body {
  position: relative;
  padding: clamp(64px, 8vw, 96px) 0 0;
}

.notification {
  position: fixed;
  top: 108px;
  right: 24px;
  z-index: 1200;
  width: min(420px, calc(100vw - 32px));
  opacity: 0;
  pointer-events: none;
  transform: translateY(-12px);
  transition: opacity 0.24s ease, transform 0.24s ease;
}

.notification.show {
  opacity: 1;
  pointer-events: auto;
  transform: translateY(0);
}

.notification-content {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  padding: 18px 18px 18px 16px;
  border-radius: 18px;
  background: #ffffff;
  box-shadow: 0 18px 42px rgba(15, 23, 42, 0.14);
  border: 1px solid rgba(148, 163, 184, 0.18);
}

.notification.success .notification-icon {
  color: #22c55e;
}

.notification.error .notification-icon {
  color: #ef4444;
}

.notification-icon {
  font-size: 2rem;
  line-height: 1;
  margin-top: 2px;
}

.notification-message {
  flex: 1;
}

.notification-message h4 {
  margin: 0 0 6px;
  font-size: 1.5rem;
  font-weight: 800;
  color: #0f172a;
}

.notification-message p {
  margin: 0;
  font-size: 1.35rem;
  line-height: 1.65;
  color: #64748b;
}

.notification-close {
  border: none;
  background: transparent;
  color: #64748b;
  cursor: pointer;
  font-size: 1.6rem;
  padding: 2px;
}

.contact-grid {
  display: grid;
  grid-template-columns: minmax(0, 0.92fr) minmax(0, 1.08fr);
  gap: clamp(28px, 4vw, 48px);
  align-items: start;
}

.contact-info {
  padding-top: 6px;
}

.contact-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 36px;
  padding: 0 14px;
  border-radius: 12px;
  background: #e8f0ff;
  color: #3b82f6;
  font-size: 1.3rem;
  font-weight: 800;
  letter-spacing: 0.02em;
}

.contact-title {
  margin: 24px 0 14px;
  font-size: clamp(2.9rem, 4vw, 4.2rem);
  line-height: 1.16;
  font-weight: 800;
  color: #0f172a;
}

.contact-description {
  margin: 0 0 10px;
  font-size: 1.65rem;
  line-height: 1.85;
  color: #64748b;
  font-weight: 600;
}

.contact-note {
  margin: 0 0 30px;
  font-size: 1.45rem;
  line-height: 1.75;
  color: #94a3b8;
  font-weight: 600;
}

.info-list {
  display: grid;
  gap: 16px;
}

.info-item {
  display: flex;
  align-items: flex-start;
  gap: 16px;
}

.info-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  border-radius: 14px;
  background: linear-gradient(135deg, #dbeafe 0%, #e2e8f0 100%);
  font-size: 1.8rem;
  flex-shrink: 0;
}

.info-copy h4 {
  margin: 0 0 6px;
  font-size: 1.6rem;
  font-weight: 800;
  color: #0f172a;
}

.info-copy p,
.info-copy a {
  margin: 0;
  font-size: 1.45rem;
  line-height: 1.8;
  color: #64748b;
  text-decoration: none;
}

.info-copy a:hover {
  color: #3b82f6;
}

.contact-form-card {
  border-radius: 28px;
  background: #f5f7fb;
  padding: clamp(26px, 4vw, 34px);
  box-shadow: 0 24px 58px rgba(15, 23, 42, 0.08);
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 22px 18px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.form-group.full-width {
  margin-top: 22px;
}

.form-group label {
  font-size: 1.5rem;
  font-weight: 800;
  color: #0f172a;
}

.form-group input,
.form-group select,
.form-group textarea {
  width: 100%;
  border: 1px solid rgba(148, 163, 184, 0.26);
  border-radius: 14px;
  background: #ffffff;
  padding: 0 16px;
  font-size: 1.5rem;
  color: #0f172a;
  outline: none;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
  box-sizing: border-box;
}

.form-group input,
.form-group select {
  height: 52px;
}

.form-group textarea {
  min-height: 160px;
  padding-top: 14px;
  resize: vertical;
}

.form-group input::placeholder,
.form-group textarea::placeholder {
  color: #94a3b8;
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  border-color: rgba(62, 114, 232, 0.7);
  box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.12);
}

.submit-button {
  width: 100%;
  height: 56px;
  margin-top: 22px;
  border: none;
  border-radius: 14px;
  background: linear-gradient(90deg, #3362e8 0%, #6a40ef 100%);
  color: #ffffff;
  font-size: 1.6rem;
  font-weight: 800;
  cursor: pointer;
  transition: transform 0.22s ease, box-shadow 0.22s ease, opacity 0.22s ease;
}

.submit-button:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 18px 34px rgba(58, 95, 229, 0.2);
}

.submit-button:disabled {
  cursor: wait;
  opacity: 0.85;
}

@media (max-width: 1024px) {
  .contact-grid {
    grid-template-columns: 1fr;
  }

  .contact-form-card {
    order: 2;
  }
}

@media (max-width: 768px) {
  .demo-banner {
    padding: 60px 18px;
  }

  .demo-title {
    font-size: clamp(3rem, 9vw, 4.1rem);
  }

  .demo-subtitle {
    font-size: 1.55rem;
    line-height: 1.7;
  }

  .contact-body {
    padding-top: 46px;
  }

  .contact-title {
    font-size: clamp(2.6rem, 7vw, 3.4rem);
  }

  .form-grid {
    grid-template-columns: 1fr;
  }

  .notification {
    top: 92px;
    right: 12px;
    left: 12px;
    width: auto;
  }
}
</style>
