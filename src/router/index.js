import Vue from 'vue'
import VueRouter from 'vue-router'
import HomeView from '../views/HomeView.vue'
import { canViewTransition } from '@/utils/motion'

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
        // Con transición de vista la página nueva ya está puesta; sin ella hay que esperar el fundido
        setTimeout(() => resolve({ selector: to.hash, offset: { x: 0, y: 60 } }), canViewTransition() ? 0 : 350)
      })
    }
    return { x: 0, y: 0 }
  }
})

// Entre páginas, el navegador anima de la vista anterior a la nueva: la frase del caso viaja a su portada.
let finish = null
const done = () => {
  if (finish) finish()
  finish = null
}
router.beforeResolve((to, from, next) => {
  if (!from.matched.length || to.path === from.path || !canViewTransition()) return next()
  document.startViewTransition(() => new Promise(resolve => {
    finish = resolve
    next()
  }))
})
// Dos vueltas: una pinta la vista y la otra coloca el scroll
router.afterEach(() => Vue.nextTick(() => setTimeout(done, 30)))
router.onError(done)

export default router
