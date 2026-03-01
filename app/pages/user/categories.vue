<template>
  <div class=" h-full w-full p-1 relative">
    
    <div class=" absolute rounded-2xl bg-gradient-to-br from-white to-80% to-black opacity-40 h-full w-full -z-10 blur-xs">
    </div>
    <div class="fon-linear h-full w-full rounded-2xl overflow-y-scroll grid grid-cols-1 mt-1 ml-1 ">
      <HeaderUser class=" w-full" />
      <div class="flex gap-4 overflow-x-scroll p-5 h-20">
        <button
          v-for="cat in categories"
          :key="cat.id"
          @click="customCategories = cat.id"
          class="shrink-0 px-6 h-10 rounded-full text-sm font-medium
                 transition-all duration-300
                 border border-white/10
                 backdrop-blur-md
                 hover:scale-105"
          :class="customCategories === cat.id
            ? 'bg-white text-black shadow-[0_0_20px_rgba(255,255,255,0.35)]'
            : 'bg-white/10 text-white hover:bg-white/20'"
        >
          {{ cat.name }}
        </button>
        
      </div>
      <UiLoading v-if="user.loading" />
      <UiCartList v-else :list="products" class=" p-10" />

      <div v-if="products.length > 8" class=" flex justify-center">
          <button class=" px-4 py-2 text-sm font-medium rounded-lg text-cyan-400 border border-cyan-400/40 hover:bg-cyan-400/10 hover:border-cyan-400 transition-all duration-300" @click="navigateTo(`/user/category/${customCategories}`)" > See all </button> 
        </div>
    </div>
    
  </div>
</template>

<script setup>
import { useUserStore } from '~/store/user'

  definePageMeta({
    layout: 'user',
    pageTransition : {
      name : 'page',
      mode : 'out-in'
    }
  })
  const user = useUserStore()
  const {$api} = useNuxtApp()

  const getCategories = async () => {
    const result = await $api.get('/category')
    return result.data
  }

  const customCategories = ref(1)


  const categories = ref([])
  const products = ref([])

  onMounted(async () => {
    categories.value = await getCategories()
    products.value = await user.getPorductsCards(customCategories.value)
  })

  watch( () =>customCategories.value , async (newVal) => {  
    products.value = await user.getPorductsCards(newVal)
  })
</script>