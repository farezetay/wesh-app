import { defineStore } from 'pinia'

const urlAPI = 'http://localhost:3000/api/products'

export const useProductsStore = defineStore('products', {
  state: () => ({
    products: [],
  }),
  getters: {
    allProducts: (state) => {
      return state.products
    },
  },
  actions: {
    async getApiProducts() {
      await fetch(urlAPI)
        .then((res) => res.json())
        .then((res) => {
          this.products = res
        })
        .catch((err) => {
          console.log(err)
        })
    },
    /*async toggleDone(id, payload) {
      const body = {
        done: payload,
      }
      await fetch(`${urlAPI}/${id}.json`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
      })
        .then((res) => res.json())
        .then((res) => {
          //alert('update')
          const index = this.todos.findIndex((element) => element.id === id)
          this.todos[index].done = payload
        })
        .catch((err) => {
          console.log(err)
        })
    },*/
  },
})
