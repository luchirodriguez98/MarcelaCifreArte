<template>
  <div class='flex flex-col items-center w-full'>
    <section class='w-screen h-screen flex flex-col md:flex-row gap-6 md:gap-12 pt-26 items-center justify-center px-6 md:px-10 bg-[#fcf6f2]'>
      <div class='flex flex-col gap-[30px] w-full'>
        <h1>Soy Marcela Cifre</h1>
        <p class=''>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five </p>
      </div>
      <img src="/public/images/Obra1.jpg" alt="Imagen Marcela" class='h-[70vh] rounded-lg hidden md:block'>
    </section>

  <section class='flex items-center justify-center w-screen h-[120vh] px-6 md:px-10'>
    <p class="w-full  md:w-7/10 text-center text-[#fcf6f2]">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five </p>
  </section>

  <section class="min-h-screen h-full w-screen flex flex-col items-center justify-center pt-26 gap-10 bg-[#fcf6f2] px-6 md:px-8">
    <h1>Concursos</h1>
    <div class="flex flex-wrap justify-center w-full gap-4 md:flex-row">
      <vue-flip
        v-for="(item, index) in concursos"
        :key="index"
        :width="'260px'"  
        :height="'400px'"
        :active-hover="true"
      >
        <template #front>
          <div
            class="w-full h-full bg-center bg-cover rounded-md"
            :style="{ backgroundImage: 'url(' + item.image + ')' }"
          ></div>
        </template>

        <template #back>
          <div class="w-full h-full bg-[#11120D] text-[#fcf6f2] flex items-center justify-center p-4 text-center rounded-md">
            <p>{{ item.text }}</p>
          </div>
        </template>
      </vue-flip>
    </div>
  </section>


  <section class='w-screen h-screen flex items-center justify-center px-6 md:px-10 bg-[#fcf6f2]'>
    <p class="w-full text-center md:w-7/10">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five </p>
  </section>

  <section class="w-screen min-h-screen bg-[#fcf6f2] px-6 md:px-12 py-12 flex flex-col items-center">
    <h1 class="mb-12 text-4xl font-bold">Exhibiciones</h1>

    <div class='relative flex items-center justify-center w-full h-full'>
      <div class="absolute top-0 z-0 w-[3px] h-[83%] transform -translate-x-1/2 bg-gray-200 left-1/2"></div>
      <Timeline
      :value="exhibiciones"
      align="alternate"
      class="w-full h-full md:w-[80%] gap-5"
      >
        <template #marker="{ item }">
          <div class="w-4 h-4 bg-black border-2 border-gray-600 rounded-full"></div>
        </template>
        <template #content="{ item }">
          <div class="flex flex-col gap-3 px-5">
            <h2>{{ item.title }}</h2>
            <p>{{ item.description }}</p>
          </div>
        </template>
      </Timeline>
    </div>
  </section>


  <section class='w-screen h-[120vh] md:h-screen flex flex-col items-start justify-start md:flex-row md:items-center md:justify-center gap-6 md:gap-12 bg-[#fcf6f2] px-6 md:px-10'>
    <div class='flex flex-col gap-6 md:gap-12'>
      <h1>Museo del Prado</h1>
      <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five </p>
    </div>
    <img src="/public/images/Obra1.jpg" alt="Imagen Marcela" class='h-[50vh] md:h-[70vh] rounded-lg '>
  </section>

  <section class='w-screen h-screen flex items-center justify-center md:gap-12 px-6 md:px-10 bg-[#fcf6f2]'>
      <img src="/public/images/Obra1.jpg" alt="Imagen Marcela" class='h-[50vh] md:h-[70vh] rounded-lg hidden md:block'>
      <p class="text-center md:text-start md:w-7/10">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five </p>
  </section>

  <section class='w-screen h-[120vh] flex flex-col gap-6 md:items-center justify-center px-6 md:px-10 text-[#fcf6f2]'>
    <h1>Club Español</h1>
    <p class="w-full md:w-7/10 md:text-center">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five </p>
  </section>

  <section class='w-screen h-[120vh] md:h-screen flex flex-col md:flex-row gap-6 md:gap-12 items-center justify-center px-6 md:px-10 bg-[#fcf6f2]'>
      <img src="/public/images/Obra1.jpg" alt="Imagen Marcela" class='h-[50vh] md:h-[70vh] rounded-lg'>
      <p class="text-center md:text-start md:w-7/10">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five </p>
  </section>

  <section class='w-screen h-screen flex flex-col gap-6 md:gap-12 items-center justify-center px-6 md:px-10 bg-[#fcf6f2]'>
    <p class="text-center md:w-7/10">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five </p>
    <router-link to="/contacto">
      <button class='cursor-pointer border-2 px-20 py-2 rounded-md hover:bg-[#11120D] hover:text-[#fcf6f2] hover:border-transparent transition-all duration-500 ease-in-out'>
        <p>Contactar</p>
      </button>
    </router-link>
  </section>
</div>
</template>


<script setup>
import { ref } from "vue";
import Timeline from 'primevue/timeline';
import { VueFlip } from 'vue-flip';



// Datos para los concursos, incluyendo imagen de fondo y texto
const concursos = ref([
  { image: '/public/images/Obra1.jpg', text: 'Texto del concurso 1' },
  { image: '/public/images/Obra2.jpg', text: 'Texto del concurso 2' },
  { image: '/public/images/Obra3.jpg', text: 'Texto del concurso 3' },
  { image: '/public/images/Obra4.jpg', text: 'Texto del concurso 4' }
]);

const exhibiciones = ref([
  { title: "2020", description: "Descripción de la exhibición 1." },
  { title: "2022", description: "Descripción de la exhibición 2." },
  { title: "2023", description: "Descripción de la exhibición 3." },
  { title: "2024", description: "Descripción de la exhibición 4." }
]);

// Datos para el modal
const modalVisible = ref(false);
const selectedExhibicion = ref(null);

// Abrir el modal
const openModal = (item) => {
  selectedExhibicion.value = item;
  modalVisible.value = true;
};

// Cerrar el modal
const closeModal = () => {
  modalVisible.value = false;
  selectedExhibicion.value = null;
};
</script>

<style scoped>
.p-timeline-event-connector {
  display: block;
  background-color: black !important;
}
.p-timeline-horizontal .p-timeline-event-separator {
  background-color: black !important;
}
</style>