<template>
  <div class="relative w-screen h-auto">
    <!-- Video de fondo -->
    <div class="fixed top-0 left-0 z-0 w-screen h-screen">
      <video 
        src="../../public/videos/FondoHome.mp4" 
        muted 
        loop 
        autoplay 
        playsinline
        class="object-cover w-full h-full"
      ></video>
    </div>

    <!-- Overlay con animación de entrada -->
    <AnimatePresence>
      <motion.div
        :initial="{ opacity: 0 }"
        :animate="{ opacity: 1 }"
        :transition="{ delay: 2, duration: 3, easing: 'ease-out' }"
        class="
          absolute top-0 left-0 w-screen h-screen
          flex flex-col justify-center items-center
          gap-5 px-6 md:px-8 text-[#fcf6f2]
          bg-black/70
        "
      >
        <!-- Título principal -->
        <h2 class="text-3xl text-center md:mb-2 md:text-5xl lg:text-6xl">
          Marcela Cifre Arte
        </h2>

        <!-- Descripción -->
        <p class="w-full text-center md:w-7/10">
          Con más de 20 años de trayectoria, Marcela Cifre crea un universo de color y emoción. Cada obra refleja una búsqueda por capturar lo invisible y transformarlo en arte.
          <br />
          Explorá su galería y descubrí su mundo creativo.
        </p>

        <!-- Botón de acción -->
        <router-link to="/sobremi">
          <button class="
            cursor-pointer 
            px-3.5 py-2.5 md:px-3 md:py-3
            border-2 border-white rounded-lg
            transition-all duration-300
            hover:backdrop-blur-md hover:bg-white/38
          ">
            <p>Conoce más</p>
          </button>
        </router-link>
      </motion.div>
    </AnimatePresence>
  </div>
</template>

<script setup>
import { motion, AnimatePresence } from 'motion-v';
</script>
