<template>
  <div id="app">
    <!-- Entre la portada y un caso: fundido corto para que la página no salte de golpe -->
    <transition name="page" mode="out-in">
      <router-view />
    </transition>
  </div>
</template>

<style>
#app {
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
.page-enter-active {
  transition: opacity 200ms ease;
}
.page-leave-active {
  transition: opacity 120ms ease;
}
.page-enter,
.page-leave-to {
  opacity: 0;
}
</style>
