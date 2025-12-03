<template>
  <!-- Sección de encargos personalizados -->
  <section 
    class="w-screen h-screen overflow-hidden background"
  >
    <AnimatePresence>
      <motion.div
        class="
          w-screen h-screen
          flex flex-col justify-center items-center
          gap-5 px-6 md:px-8 text-[#fcf6f2]
        "
        :initial="{ opacity: 0, y: 100 }"
        :animate="{ opacity: 1, y: 0 }"
        :transition="{ delay: 0.5, duration: 2, easing: 'ease-out' }"
      >
        <!-- Título -->
        <h1 class="text-3xl text-center md:text-5xl lg:text-6xl">
          Creación a medida
        </h1>
    
        <!-- Descripción -->
        <p class="w-full text-lg text-center md:w-7/10 md:text-xl">
          Marcela crea obras únicas que surgen del intercambio con cada persona.
          <br />
          A través de una mirada sensible y un proceso personalizado, transforma ideas, emociones y espacios en piezas cargadas de expresión.
          Cada encargo es una experiencia creativa compartida, donde el arte cobra un significado propio.
        </p>
    
        <!-- Botón de contacto -->
        <button 
          @click="openWhatsApp" 
          class="
            cursor-pointer 
            px-3.5 py-2.5 md:px-3 md:py-3
            border-2 border-white rounded-lg
            transition-all duration-300
            hover:backdrop-blur-md hover:bg-white/38
          "
        >
          <p>Solicitar Información</p>
        </button>
      </motion.div>
    </AnimatePresence>
  </section>
</template>

<script setup>
import { motion, AnimatePresence } from "motion-v";

// Número de WhatsApp y mensaje desde variables de entorno
const phoneNumber = import.meta.env.VITE_WHATSAPP_NUMBER;
const message = import.meta.env.VITE_MESSAGE_ORDER;

// Función para abrir WhatsApp en nueva pestaña
const openWhatsApp = () => {
  const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
};
</script>

<style scoped>
/* Fondo con imagen + overlay oscuro */
.background {
  background-image: 
    linear-gradient(rgba(0, 0, 0, 0.8), rgba(0, 0, 0, 0.8)), 
    url('../public/images/Obra4.jpg');
  background-size: cover;
  background-repeat: no-repeat;
  background-position: center;
}
</style>
