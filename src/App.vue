<template>
  <nav class="navbar navbar-expand-lg navbar-light">
    <div class="container">
      <span class="navbar__title">Vue 3 - Генератор Форм</span>
      <div class="nav-box">
        <button
          class="navbar-toggler"
          type="button"
          @click="showMobileMenu = !showMobileMenu"
        >
          <span class="navbar-toggler-icon"></span>
        </button>
        <div :class="['collapse navbar-collapse menu-box', { show: showMobileMenu }]">
          <ul class="navbar-nav ms-auto">
            <li class="nav-item">
              <RouterLink to="/" class="nav-link" :class="{ active: $route.path === '/' }">
                Регистрация
              </RouterLink>
            </li>
            <li class="nav-item">
              <RouterLink to="/contact" class="nav-link" :class="{ active: $route.path === '/contact' }">
                Контакты
              </RouterLink>
            </li>
            <li class="nav-item">
              <RouterLink to="/survey" class="nav-link" :class="{ active: $route.path === '/survey' }">
                Опрос
              </RouterLink>
            </li>
            <li class="nav-item">
              <RouterLink to="/advanced" class="nav-link" :class="{ active: $route.path === '/advanced' }">
                Продвинутая
              </RouterLink>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </nav>

  <RouterView />
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink, RouterView } from 'vue-router'

const showMobileMenu = ref(false)
</script>

<style scoped lang="scss">

:root {
  --bs-primary: #667eea;
  --bs-secondary: #764ba2;
}

body {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
  padding: 20px 0;
}

.nav-box{
  position: relative;
}

.navbar {
  background: #fff !important;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.navbar__title {
  font-weight: 700;
  color: #667eea !important;
  font-size: 1.5rem;
}

.navbar-toggler:focus{
  box-shadow: none;
}

.nav-item:last-child .nav-link{
  margin-bottom: 0;
  @media (min-width: 992px){
    margin-right: 0;
  }
}

@media (max-width: 991px){
  .menu-box{
    position: absolute;
    right: 0;
    top: 100%;
    z-index: 10;
    background: #fff;
    width: 240px;
    margin-top: 12px;
    padding: 12px;
    border-radius: 6px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  }
}
.nav-link {
  padding: 8px;
  margin: 0 0 4px 0;
  transition: all 0.3s ease;
  border-radius: 4px;
  color: #333 !important;
  @media (min-width: 992px){
    margin: 0 8px;
  }
  &:hover,
  &.active {
    background: #667eea;
    color: white !important;
  }
}
</style>
