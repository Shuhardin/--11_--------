<template>
  <div>
    <slot><h4>Заглушка слота</h4></slot>
    <p>Шапка приложения</p>
    <Child_comp @childemit="actionEmit" />
  </div>
</template>

<script setup>
import Child_comp from './Child_comp.vue'
function actionEmit() {
  console.log('событие emit')
}
</script>