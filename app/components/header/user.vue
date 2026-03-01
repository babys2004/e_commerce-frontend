<template>
  <header class=" fixed lg:sticky fon-radial top-0 w-full h-25 px-5 z-10 flex items-center justify-between border-b border-white">
        <div class="flex items-center gap-x-4 isolate text-white font-bold w-full">
          <div class=" flex-1 md:w-10 space-x-3">
            <button class="shadow-custom rounded-sm p-2 lg:hidden" @click="user.mobileNavbar = true">
              <Iconic :params="iconParams('menu','size-7','none','white')" class=" rotate-90 "/>
            </button>
          </div>
          <img src="/images/logo1.png" alt="" @click="navigateTo('/user/home')" class=" cursor-pointer lg:hidden scale-250 w-10 h-10 object-cover group-hover:scale-200 pt-1">
            <UiSearcBar/>
          </div>
          <button class="shadow-custom rounded-sm flex text-white gap-x-2 p-2 ml-3 lg:hidden" @click="navigateTo('/user/profile')">  
            <Iconic :params="iconParams('user','size-7','none','white')"/>
            <p>{{ profil?.name || 'guest' }}</p>
          </button>
      </header>
</template>

<script setup>

  import { useUserStore } from '~/store/user'
  const user = useUserStore()
  const profil = ref('')
  const emit  = defineEmits(['mobile'])

  onMounted( async () => {   
    if(user.token){
      profil.value = await user.getUser()
      await user.getFanGame()
      await user.getOrderCart()
    }
  })

  watch( () => user.showLogin , async () => {
    if(user.token){
      profil.value = await user.getUser()
      await user.getFanGame()
      await user.getOrderCart()
    } else{
      profil.value = ''
    }
  })

 
</script>