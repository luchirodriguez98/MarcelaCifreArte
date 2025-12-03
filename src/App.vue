<template>
  <div class='main'></div>
  <section>
    <nav class='w-screen '>
      <Navbar />
    </nav>
    <router-view />
  </section>
</template>

<script setup>
import Navbar from './components/Navbar.vue';
</script>

<style scoped>
.main {
  position: fixed;
  top: 0;
  left: 0;
  z-index: -1;
  width: 100vw;
  height: 100vh;
  background-image: linear-gradient(rgba(0, 0, 0, 0.8), rgba(0, 0, 0, 0.8)), url('../public/images/Generic.jpg');
  background-size: cover;
  background-repeat: none;
  background-position: bottom;
}
</style>