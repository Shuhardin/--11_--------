<template>
  <div>
    <h1>hello world</h1>
    <p>Это главная страница</p>
    
    <Myheader>
      <p style="color: brown;">Контент в слоте на главной</p>
    </Myheader>
    
    <Mycomponent title="фотки" />
    
    <Myfooter />
  </div>
</template>

<script setup>
import Myheader from './Myheader.vue'
import Mycomponent from './Mycomponent.vue'
import Myfooter from './Myfooter.vue'
</script>