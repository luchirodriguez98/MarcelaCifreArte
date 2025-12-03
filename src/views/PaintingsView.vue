<template>
  <!-- Sección de slider de obras -->
  <section 
    class="
      w-screen h-full md:h-screen bg-[#fcf6f2] px-6 md:px-10
      flex flex-col md:flex-row items-center
      md:pt-26 py-30 md:pb-0 md:justify-center gap-10
    "
  >

    <!-- DESKTOP: slider con fade -->
    <div class="hidden w-full md:flex md:flex-row md:justify-between md:items-center">

      <!-- Texto de la obra activa -->
      <div class="w-[55vw]">
        <transition name="fade" mode="out-in">
          <div :key="activeIndex" class="flex flex-col items-start gap-3">
            <h1>{{ obras[activeIndex].titulo }}</h1>
            <p>{{ obras[activeIndex].descripcion }}</p>
            <button
              @click="openWhatsApp(`Estoy interesado en ${obras[activeIndex].titulo}`)"
              class="w-10 h-10 mt-4 transition-all duration-500 ease-in-out cursor-pointer hover:scale-120"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                strokeWidth="1.5" stroke="currentColor"
                class="text-[#11120D]"
              >
                <path strokeLinecap="round" strokeLinejoin="round" 
                  d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" 
                />
              </svg>
            </button>
          </div>
        </transition>
      </div>

      <!-- Imagen de la obra con botones de navegación -->
      <div class="flex md:w-[35vw] items-center justify-between">
        <!-- Botón anterior -->
        <button 
          @click="prevSlide"
          class="w-10 h-10 transition-all duration-500 ease-in-out -translate-y-1/2 bg-white bg-opacity-50 rounded-full cursor-pointer left-2 top-1/2 hover:scale-120"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" 
            strokeWidth="3" stroke="currentColor" class="text-[#11120D]"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
          </svg>
        </button>

        <!-- Imagen activa -->
        <transition name="fade" mode="out-in">
          <img
            :key="activeIndex"
            :src="obras[activeIndex].imagen"
            class="w-auto h-[70vh] object-cover rounded-lg"
          />
        </transition>

        <!-- Botón siguiente -->
        <button 
          @click="nextSlide"
          class="w-10 h-10 transition-all duration-500 ease-in-out -translate-y-1/2 bg-opacity-50 rounded-full cursor-pointer right-2 top-1/2 hover:scale-120"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
            strokeWidth="1.5" stroke="currentColor" class="text-[#11120D]"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
          </svg>
        </button>
      </div>
    </div>

    <!-- MÓVIL: lista apilada -->
    <div class="flex flex-col w-full gap-20 md:hidden">
      <div v-for="(obra, index) in obras" :key="'mobile-' + index" class="flex flex-col gap-4">
        <h1>{{ obra.titulo }}</h1>
        <img :src="obra.imagen" class="object-cover w-full h-auto rounded-lg max-w-[250px]" />
        <p>{{ obra.descripcion }}</p>
        <button
          @click="openWhatsApp(`Estoy interesado en ${obra.titulo}`)"
          class="w-8 h-8"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
            strokeWidth="1.5" stroke="currentColor" class="text-[#11120D]"
          >
            <path strokeLinecap="round" strokeLinejoin="round" 
              d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" 
            />
          </svg>
        </button>
      </div>
    </div>

  </section>
</template>

<script setup>
import { ref, reactive } from "vue";

// Número de WhatsApp desde variables de entorno
const phoneNumber = import.meta.env.VITE_WHATSAPP_NUMBER;

// Estado del slider
const activeIndex = ref(0);

// Obras disponibles
const obras = reactive([
  { titulo: "Obra 1", descripcion: "Lorem Ipsum...", imagen: "/public/images/Obra1.jpg" },
  { titulo: "Obra 2", descripcion: "Lorem Ipsum...", imagen: "/public/images/Obra2.jpg" },
  { titulo: "Obra 3", descripcion: "Lorem Ipsum...", imagen: "/public/images/Obra3.jpg" },
  { titulo: "Obra 4", descripcion: "Lorem Ipsum...", imagen: "/public/images/Obra4.jpg" },
  { titulo: "Obra 5", descripcion: "Lorem Ipsum...", imagen: "/public/images/Obra5.jpg" },
  { titulo: "Obra 6", descripcion: "Lorem Ipsum...", imagen: "/public/images/Obra6.jpg" },
]);

// Navegación del slider
const nextSlide = () => {
  activeIndex.value = (activeIndex.value + 1) % obras.length;
};
const prevSlide = () => {
  activeIndex.value = (activeIndex.value - 1 + obras.length) % obras.length;
};

// Abrir WhatsApp
const openWhatsApp = (message) => {
  window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, "_blank");
};
</script>

<style scoped>
/* Animación fade para transición de slides */
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.5s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
</style>
