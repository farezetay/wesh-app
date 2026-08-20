<script setup>
import { useAuthStore } from '@/stores/auth'
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter() // récupère l'objet contentant mes routes
const authStore = useAuthStore()
const user = ref({
  "first_name": '',
  "last_name": '',
  "email": '',
  "password": ''
})



const error = ref(false)

const connexion = async() => {
  const success = await authStore.register(user.value)
  if(success === true) {
    router.push('/')
  }
  else {
    error.value = true
  }
}
</script>
<template>
  <h1>Register</h1>
  <p class="error" v-show="error">Inscription impossible</p>
  <form action="" @submit.prevent="connexion">
    <input type="text" name="first_name" id="first_name" placeholder="Prénom" v-model.trim="user.first_name" />
    <br />
    <input type="text" name="last_name" id="last_name" placeholder="Nom" v-model.trim="user.last_name" />
    <br />
    <input type="text" name="email" id="email" placeholder="Email" v-model.trim="user.email" />
    <br />
    <input type="text" name="password" id="password" placeholder="password" v-model.trim="user.password" />
    <br />
    <button>S'inscrire'</button>
  </form>
</template>
<style scoped></style>