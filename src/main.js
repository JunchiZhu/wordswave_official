import { createApp } from 'vue';
import App from './App.vue';
import router from './router';
import { localeState, setLocale, syncI18nMeta, t, tm, toggleLocale } from './i18n';

const app = createApp(App);

app.mixin({
  computed: {
    currentLocale() {
      return localeState.locale;
    },
  },
  methods: {
    t,
    tm,
    setLocale,
    toggleLocale,
  },
});

app.use(router);
syncI18nMeta();
app.mount('#app');
