<template>
  <section class="w-full flex flex-col pr-[50px]">
    <a 
      v-for="(item, index) in items" 
      :key="index" 
      :href="item.url" 
      :class="{'border-b-2 border-b-[#11120d4f] py-8': index < items.length - 1, 'py-8': index >= items.length - 1}"
    >
      <h1>{{ item.title }}</h1>
      <p>{{ item.date }}</p>
    </a>
  </section>
</template>

<script setup>
import { ref } from 'vue';

// Lista de objetos con títulos y fechas
const items = ref([
  { title: 'Titulo 1', date: 'Fecha 1', url:"" },
  { title: 'Titulo 2', date: 'Fecha 2', url:"" },
  { title: 'Titulo 3', date: 'Fecha 3', url:"" },
  { title: 'Titulo 4', date: 'Fecha 4', url:"" },
  { title: 'Titulo 5', date: 'Fecha 5', url:"" },
  { title: 'Titulo 6', date: 'Fecha 6', url:"" }
]);
</script>
