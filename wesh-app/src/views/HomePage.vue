<script setup>
import { ref, onMounted } from 'vue'
import { useProductsStore } from '@/stores/products';

const productsStore = useProductsStore()

const products = ref([])

onMounted(async () => {
  await productsStore.getApiProducts()
  
  products.value = productsStore.allProducts
  

})

</script>
<template>
  <h1>Products
  </h1>
  <ul>
    <li v-for="item in products">
      <span>{{ item.title }}</span>
      <img :src="item.photo" :alt="item.description">
      <span>{{ item.price }}</span>
    </li>
  </ul>
</template>
<style scoped>h1 {
  max-width: 1250px;
  margin: 2rem auto;
  color: #333;
}

ul {
  max-width: 1250px;
  margin: 0 auto;
  padding: 0;

  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

li {
  width: 200px;
  background: white;
  border-radius: 4px;
  overflow: hidden;
  box-shadow: 0 0 6px rgba(51, 51, 51, 0.15);
  transition: 0.2s ease;

  display: flex;
  flex-direction: column;
}

li:hover {
  transform: scale(1.04);
}

img {
  width: 100%;
  height: 210px;
  object-fit: cover;
}

span {
  padding: 0.8rem;
}

span:first-child {
  font-weight: bold;
  color: #333;
}

span:last-child {
  color: #2eb7eb;
  font-weight: bold;
}

@media screen and (max-width: 600px) {
  ul {
    padding: 1rem;
  }

  li {
    width: 100%;
  }
}
</style>