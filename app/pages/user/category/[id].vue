<template>
  <div class=" h-full w-full p-1 relative">
    <div class=" absolute  rounded-2xl bg-gradient-to-br from-white to-80% to-black opacity-40 h-full w-full -z-10 blur-xs">
  </div>
    <div class="h-full rounded-2xl mt-1 ml-1  p-5 overflow-y-scroll fon-linear ">
      <UiGoBack/>
      <UiCartList :list="products" />
    </div>
  </div>
</template>

<script setup>
import { useUserStore } from '~/store/user'


  definePageMeta({
    layout:'user',
  })
  const route = useRoute()
  const user = useUserStore()

  const products = ref([])

  


  onMounted( async () => {
    products.value = await user.getPorductsByCategory(route.params.id)
    console.log(products.value)
  })
</script>

