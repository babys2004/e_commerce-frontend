<template>
  <div class=" h-full w-full lg:p-1 relative">
    <div class=" absolute  rounded-2xl bg-gradient-to-br from-white to-80% to-black opacity-40 h-full w-full -z-10 blur-xs">
  </div>
    <div class=" h-full rounded-2xl mt-1 ml- 1  overflow-y-scroll  grid grid-cols-1 fon-linear ">
      <HeaderUser class=" w-full" />
      <div class=" px-5 2xl:px-10 my-5 md:my-15">
        <SwiperHome/>
      </div>
      <p class=" md:p-10 text-xl text-white">Most popular</p>
      <UiLoading v-if="user.loading" />
      <UiCartList v-else :list="products" />
    </div>
  </div>
</template>

<script setup>
import { useUserStore } from '~/store/user'

  definePageMeta({
    layout:'user'
  })

  const user = useUserStore()
  const products = ref([])


  onMounted( async () => {
    products.value = await user.getPopularCards()
  })
</script>

