import Vue from 'vue'
import VueRouter from 'vue-router'
import HomeView from '../views/HomeView.vue'

Vue.use(VueRouter)

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: "/casos/:slug",
    name: "case",
    component: () => import(/* webpackChunkName: "case" */ "../views/CaseStudyView.vue")
  },
  {
    path: '/about',
    name: 'about',
    // route level code-splitting
    // this generates a separate chunk (about.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    component: () => import(/* webpackChunkName: "about" */ '../views/AboutView.vue')
  }
]

const router = new VueRouter({
  mode: 'history',
  base: process.env.BASE_URL,
  routes,
  // Al volver de un caso, regresa a la sección indicada en el hash (por ejemplo #ux).
  scrollBehavior(to, from, saved) {
    if (saved) return saved
    if (to.hash) {
      return new Promise(resolve => {
        setTimeout(() => resolve({ selector: to.hash, offset: { x: 0, y: 60 } }), 350)
      })
    }
    return { x: 0, y: 0 }
  }
})

export default router
