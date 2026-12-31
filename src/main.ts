import './lib/viewport';
import '@fontsource/lilita-one/400.css';
import '@fontsource-variable/recursive/full.css';
import { createApp } from 'vue';
import App from './App.vue';
import { locale } from './lib/i18n';
import './main.css';

document.documentElement.lang = locale;
createApp(App).mount('#app');
