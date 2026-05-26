<template>
  <div>
    User {{ username }} with post {{ postId }}
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'

const route = useRoute()
const username = route.params.username
const postId = route.params.postId
</script>