<template>
  <div>
    <h4>{{ title }}</h4>
    <div v-for="(item, index) in dataFetch" :key="index">
      <div style="width: 18rem;">
        <img :src="item.url" alt="...">
        <div>
          <h5>{{ item.title }}</h5>
          <p>номер id - {{ item.id }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: ['title'],
  data() {
    return {
      dataFetch: null,
      num: 5,
    }
  },
  async mounted() {
    const response = await fetch(`https://jsonplaceholder.typicode.com/photos?_limit=${this.num}`)
    this.dataFetch = await response.json()
    console.log(this.dataFetch)
  }
}
</script>