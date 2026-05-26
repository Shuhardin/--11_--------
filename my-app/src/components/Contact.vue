<template>
  <div>
    <h1>Контакты</h1>
    <p>Телефон: +777</p>
    <p>Email: molodec@krutoi.com</p>
    <RouterLink to="/contact/inside">Внутренняя страница</RouterLink>
    
    <RouterView />
  </div>
</template>

<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>