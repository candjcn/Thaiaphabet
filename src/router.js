import { createRouter, createWebHashHistory } from 'vue-router'
import Home from './views/Home.vue'
import Lesson from './views/Lesson.vue'
import Classroom from './views/Classroom.vue'
import Reference from './views/Reference.vue'
import Review from './views/Review.vue'

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/classroom/:id?', name: 'Classroom', component: Classroom },
  { path: '/reference', name: 'Reference', component: Reference },
  { path: '/review', name: 'Review', component: Review },
  { path: '/lesson/:id', name: 'Lesson', component: Lesson, props: true },
]

export const router = createRouter({
  history: createWebHashHistory(),
  routes,
})
