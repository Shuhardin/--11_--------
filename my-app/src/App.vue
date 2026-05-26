<script setup>
</script>

<template>
  <div>
    <nav>
      <RouterLink to="/">Home</RouterLink> |
      <RouterLink to="/about">About</RouterLink> |
      <RouterLink to="/contact">Contact</RouterLink> |
      <RouterLink to="/user/123">User 123</RouterLink> |
      <RouterLink to="/task">Redirect to about</RouterLink>
    </nav>

    <hr />

    <RouterView />
  </div>
</template>

<style scoped>
nav {
  padding: 10px;
  background-color: #FDFFF5;
}
a {
  margin: 0 5px;
}
</style>