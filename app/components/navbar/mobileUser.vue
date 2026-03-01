<template>
  <div class="fixed inset-y-0 left-0 w-full z-50" @click.self="user.mobileNavbar = false">
    <nav class="h-full pointer-events-auto w-55 fon-linear border-r border-white/10 shadow-2xl flex flex-col py-6 px-4 text-white">
      <!-- <section class="flex items-center gap-x-3  cursor-pointer hover:opacity-80 transition-opacity" @click="user.mobileNavbar = false ,navigateTo('/user/home')">
        <img src="/images/logo1.png" alt="Logo" class="w-5 h-5 scale-300 object-cover drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]">
        <span class="font-bold text-xs tracking-wider text-nowrap">GAME ZONE</span>
      </section> -->
        
        <ul class=" text-white flex flex-col gap-3">
          <RouteButton @click="user.mobileNavbar = false" :key="value.name" :route="value.route" :name="value.name" :iconName="value.iconName" v-for="value in RouteName" >
            <span v-if="user.fanLength && value.name == 'favourite'" class="absolute top-2 left-8 text-[10px] bg-red-500 text-white w-5 h-5 flex items-center justify-center rounded-full border-2 border-[#1a2431] font-bold shadow-lg shadow-red-500/40"> {{ user.fanLength }} </span>
            <span v-if="user.orderLength  && value.name == 'cart'" class="absolute top-2 left-8 text-[10px] bg-sky-600 text-white w-5 h-5 flex items-center justify-center rounded-full border-2 border-[#1a2431] font-bold shadow-lg shadow-sky-500/40"> {{ user.cartLength }} </span>
          </RouteButton>
        </ul>
    </nav>
  </div>
</template>


<script setup>
  import { useUserStore } from '~/store/user'
  
  const user = useUserStore()

  onMounted( async () => {   
    if(user.token){
      await user.getFanGame()
      await user.getOrderCart()
    }
  })

const RouteName = computed(() => [
  {
    name: 'home',
    iconName: 'home',
    route: 'home'
  },
  {
    name: 'categories',
    iconName: 'category',
    route: 'categories'
  },
  {
    name: 'favourite',
    iconName: user.fanLength ? 'favourite' : 'like',
    route: 'favourite'
  },
  {
    name: 'cart',
    iconName: user.cartLength ? 'cart' : 'cart_none',
    route: 'cart'
  }
])
</script>