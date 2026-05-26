import { createApp } from 'vue'
import App from './App.vue'
import { createMemoryHistory, createRouter } from 'vue-router'

import Home from './components/Home.vue'
import About from './components/About.vue'
import Contact from './components/Contact.vue'
import Inside from './components/Inside.vue'
import User from './components/User.vue'
import Userdata from './components/Userdata.vue'
import NotFound from './components/NotFound.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/about', component: About },
  { path: '/contact', component: Contact },
  { path: '/contact/inside', component: Inside },
  { path: '/user/:id', component: User },
  { path: '/users/:username/posts/:postId', component: Userdata },
  { path: "/:pathMatch(.*)*", component: NotFound },
  { path: '/task', redirect: to => 'about' }
]

const router = createRouter({
  history: createMemoryHistory(),
  routes,
})

const app = createApp(App)
app.use(router)
app.mount('#app')