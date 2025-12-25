import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router'
import RegistrationPage from '@/views/RegistrationPage.vue'
import ContactPage from '@/views/ContactPage.vue'
import SurveyPage from '@/views/SurveyPage.vue'
import AdvancedFormPage from '@/views/AdvancedFormPage.vue'

const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    name: 'Registration',
    component: RegistrationPage
  },
  {
    path: '/contact',
    name: 'Contact',
    component: ContactPage
  },
  {
    path: '/survey',
    name: 'Survey',
    component: SurveyPage
  },
  {
    path: '/advanced',
    name: 'Advanced',
    component: AdvancedFormPage
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
