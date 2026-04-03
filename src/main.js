import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'

createApp(App).mount('#app')

document.getElementById('monBouton').addEventListener('click', function() {
    document.getElementById('monTitre').innerText = 'Nouveau texte';
});
