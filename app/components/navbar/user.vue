<template>
  <div class=" relative w-55 group h-full ">
      <div class=" absolute rounded-2xl bg-gradient-to-br from-white to-80% to-black opacity-40 h-full w-full top-0 -z-1 blur-xs"> </div>
      <nav class=" h-full  ml-1 p-3 flex flex-col rounded-2xl group fon-linear" >
        <section class=" flex text-nowrap font-bold ml-2 my-3 gap-x-3 text-white cursor-pointer" @click="navigateTo('/user/home')">
          <img src="/images/logo1.png" alt="" class=" scale-250 w-10 h-10 object-cover group-hover:scale-200">
          <span class=" overflow-hidden">GAME ZONE</span>
        </section>
        <ul class=" text-white flex-1 h-full flex flex-col space-y-2 mt-2">
          <RouteButton  @click="user.mobileNavbar = false" :key="value.name" :name="value.name" :route="value.route" :iconName="value.iconName" v-for="value in RouteName" >
            <span v-if="user.fanLength && value.name == 'favourite'" class="absolute top-2 left-8 text-[10px] bg-red-500 text-white w-5 h-5 flex items-center justify-center rounded-full border-2 border-[#1a2431] font-bold shadow-lg shadow-red-500/40"> {{ user.fanLength }} </span>
            <span v-if="user.cartLength  && value.name == 'cart'" class="absolute top-2 left-8 text-[10px] bg-sky-600 text-white w-5 h-5 flex items-center justify-center rounded-full border-2 border-[#1a2431] font-bold shadow-lg shadow-sky-500/40"> {{ user.cartLength }} </span>
          </RouteButton>
        </ul>
        <div> 
          <RouteButton @click="user.mobileNavbar = false" :name=" userInfo?.name || 'guest'" :route="'profile'" :iconName="'user'"/>
        </div>
    </nav>
  </div>
</template>

<script setup>
  import { useUserStore } from '~/store/user'
  const user = useUserStore()
  const userInfo = ref()

  onMounted( async () => {
    if(user.token){
    userInfo.value = await user.getUser()
    await  user.getFanGame()
    await user.getOrderCart()
    }
  })

  watch(() => user.token , async () => {
    if(user.token){
    userInfo.value = await user.getUser()
    await  user.getFanGame()
    await user.getOrderCart()
    }else if(!user.token){
      userInfo.value = null
    }
  })

  const RouteName = computed(() => [
  {
    name: 'home',
    iconName: 'home',
    route : 'home'
  },
  {
    name: 'categories',
    iconName: 'category',
    route : 'categories'
  },
  {
    name: 'favourite',
    iconName: user.fanLength ? 'favourite' : 'like',
    route : 'favourite'
  },
  {
    name: 'cart',
    iconName: user.cartLength ? 'cart' : 'cart_none',
    route : 'cart'
  }
])

</script>