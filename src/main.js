import { createApp } from 'vue'
import App from './App.vue'
import router from './routes/router'
import PrimeVue from 'primevue/config';
import './style.css'

const app = createApp(App);

app.use(router);
app.use(PrimeVue);
app.mount('#app');
