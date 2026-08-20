<script setup>
import { useAuthStore } from '@/stores/auth'
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter() // récupère l'objet contentant mes routes
const authStore = useAuthStore()
const user = ref({
  "email": '',
  "password": ''
})



const error = ref(false)

const connexion = async() => {
  const success = await authStore.login(user.value)
  if(success === true) {
    router.push('/')
  }
  else {
    error.value = true
  }
}


</script>
<template>
  <h1>Login</h1>
  <p class="error" v-show="error">Erreur de login/mot de passe</p>
  <form action="" @submit.prevent="connexion">
    <input type="text" name="email" id="email" placeholder="Email" v-model.trim="user.email" />
    <br />
    <input type="text" name="password" id="password" placeholder="password" v-model.trim="user.password" />
    <br />
    <button>Se connecter</button>
  </form>
</template>
<style scoped></style>