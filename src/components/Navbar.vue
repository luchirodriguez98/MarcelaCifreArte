<template>
  <!-- Barra de navegación -->
  <nav 
    class="fixed top-0 flex items-center justify-between w-full px-6 py-4 transition-all duration-300 md:px-8 z-1"
    :class="[isScrolled ? 'backdrop-blur-2xl' : 'bg-transparent']"
  >

    <!-- Logo -->
    <router-link to="/">
      <img 
        :src="isHome ? '/logos/Logo_White.png' : '/logos/Logo_Black.png'" 
        alt="Logo" 
        class="w-20 md:w-25"
      >
    </router-link>

    <!-- Menú móvil -->
    <div class="relative block md:hidden">

      <!-- Botón SVG hamburguesa / X -->
      <button @click="toggleMenu" class="w-8 h-8 md:hidden">
        <svg 
          xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
          stroke-width="1.5" stroke="currentColor"
          :class="[
            isHome ? 'text-[#fcf6f2]' : 'text-black',
            'transition-transform duration-500',
            modalVisible ? 'rotate-180' : 'rotate-0'
          ]"
        >
          <path 
            stroke-linecap="round" 
            stroke-linejoin="round" 
            :d="modalVisible 
              ? 'M6 18 18 6M6 6l12 12'  /* X */ 
              : 'M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5'  /* hamburguesa */" 
          />
        </svg>
      </button>

      <!-- Menú móvil animado -->
      <AnimatePresence>
        <motion.div 
          v-if="modalVisible"
          :initial="{ opacity: 0, y: -30 }"
          :animate="{ opacity: 1, y: 0 }"
          :exit="{ opacity: 0, y: -30 }"
          :transition="{ duration: 0.4, easing: 'ease-out' }"
          class="
            absolute top-10 right-[-5px] bg-black rounded-sm 
            p-6 shadow-lg
          "
        >
          <ul class="flex flex-col gap-5">
            <li v-for="(section, index) in sections" :key="index">
              <router-link :to="section.path" @click="toggleMenu">
                <p 
                  class="
                    text-end ml-20 transition-all duration-500 
                    hover:opacity-100 text-[#fcf6f2]
                  "
                  :class="[
                    $route.path === section.path ? 'opacity-100 border-b-2' : 'opacity-40'
                  ]"
                >
                  {{ section.name }}
                </p>
              </router-link>
            </li>
          </ul>
        </motion.div>
      </AnimatePresence>
    </div>

    <!-- Menú de escritorio -->
    <div class="hidden md:block">
      <ul class="flex gap-8">
        <li v-for="(section, index) in sections" :key="index">
          <router-link :to="section.path">
            <p 
              class="transition-all duration-500 hover:opacity-100"
              :class="[
                $route.path === section.path ? 'opacity-100 border-b-2' : 'opacity-40',
                isScrolled ? 'opacity-100' : 'opacity-40',
                isHome ? 'text-[#fcf6f2]' : 'text-black'
              ]"
            >
              {{ section.name }}
            </p>
          </router-link>
        </li>
      </ul>
    </div>

  </nav>
</template>

<script setup>
import { ref, onMounted, onUnmounted, computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import { motion, AnimatePresence } from "motion-v";

// Router
const router = useRouter();
const route = useRoute();
const sections = router.options.routes;

// Determinar si estamos en home o páginas con fondo oscuro
const isHome = computed(() => ["/", "/contacto", "/encargos"].includes(route.path));

// Control del scroll para cambiar estilos de la barra
const isScrolled = ref(false);
const handleScroll = () => {
  isScrolled.value = window.scrollY > 50;
};

// Estado del menú móvil
const modalVisible = ref(false);
const toggleMenu = () => {
  modalVisible.value = !modalVisible.value;
};

// Listeners del scroll
onMounted(() => window.addEventListener("scroll", handleScroll));
onUnmounted(() => window.removeEventListener("scroll", handleScroll));
</script>
