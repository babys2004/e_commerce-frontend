<template>
  <div class=" h-full w-full p-1 relative"> 
    <div class=" absolute rounded-2xl bg-gradient-to-br from-white to-80% to-black opacity-40 h-full w-full -z-10 blur-xs">
    </div>
    <div class=" fon-linear h-full rounded-2xl overflow-y-scroll">
      <HeaderUser class="w-full" />
      <div v-if="user.fanLength > 0">
        <UiLoading v-if="user.loading" />
        <UiCartList v-else :list="user.fanGame" />  
      </div>
      <div v-else class="   rounded-2xl ml-1 mt-1 flex items-center justify-center h-full">
      <p class=" text-white text-3xl">No item</p>
    </div>
    </div>
  </div>
</template>

<script setup>
import { useUserStore } from '~/store/user';
definePageMeta({
    middleware:'auth-user',
    layout: 'user'
  })
  const user = useUserStore()

  onMounted(async () => {
    if(user.token){
      await user.getFanGame()
    }
  })

  
</script>