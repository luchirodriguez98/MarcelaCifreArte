<template>
  <!-- Sección de contacto -->
  <section class="w-screen h-screen overflow-hidden">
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
        <h1 class="text-center">
          El arte también es diálogo.
        </h1>

        <!-- Descripción -->
        <p class="w-full text-center md:w-7/10">
          Para consultas, colaboraciones o adquisición de obras, comunicarse con Marcela a través de los siguientes medios disponibles.
        </p>

        <!-- Iconos de contacto -->
        <div class="flex items-center h-12 gap-8">
          <!-- WhatsApp -->
          <button 
            @click="openWhatsApp" 
            class="
              cursor-pointer
              w-8 h-8
              text-[#fcf6f2]
              hover:scale-120 transition-transform duration-500 ease-in-out
            "
          >
            <img src="/public/rrss/Print_Glyph_White.png" alt="WhatsApp">
          </button>

          <!-- Instagram -->
          <a 
            href="https://www.instagram.com/marcelacifre/" 
            target="_blank" 
            class="w-8 h-8 cursor-pointer text-[#fcf6f2] hover:scale-120 transition-transform duration-500 ease-in-out"
          >
            <img src="/public/rrss/Instagram_Glyph_White.png" alt="Instagram">
          </a>

          <!-- Facebook -->
          <a 
            href="https://www.facebook.com/MCifre.arte" 
            target="_blank" 
            class="w-8 h-8 cursor-pointer text-[#fcf6f2] hover:scale-120 transition-transform duration-500 ease-in-out"
          >
            <img src="/public/rrss//Facebook_Logo_Secondary.png" alt="Facebook">
          </a>
        </div>
      </motion.div>
    </AnimatePresence>
  </section>
</template>

<script setup>
import { motion, AnimatePresence } from "motion-v";

// Número de WhatsApp y mensaje desde variables de entorno
const phoneNumber = import.meta.env.VITE_WHATSAPP_NUMBER;
const message = import.meta.env.VITE_MESSAGE_CONTACT;

// Función para abrir WhatsApp en una nueva pestaña
const openWhatsApp = () => {
  const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
};
</script>
