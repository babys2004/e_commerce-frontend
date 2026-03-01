<template>
  <div class=" h-full w-full lg:p-1 relative overflow-y-scroll">
    <div class=" absolute  rounded-2xl bg-gradient-to-br from-white to-80% to-black opacity-40 h-full w-full -z-10 blur-xs">
  </div>
  <div class="sm:p-4 md:p-6 text-white lg:flex gap-x-10 fon-linear rounded-xl h-full isolate">

    <section class=" max-lg:mt-10">
      <div class=" relative p-2 lg:p-6 mx-auto lg:m-0 w-50 rounded-xl text-center bg-[#1E293B]" >
        <div
          class="lg:w-28 lg:h-28 h-15 w-15 mx-auto rounded-full "
        >
          <Iconic :params="iconParams('user','size-15 lg:size-28','none','white')" />
        </div>
  
        <div class="text-center space-y-1 mt-4">
          <h2 class="text-xl font-bold">{{userInfo.name}}</h2>
          <p class="text-white/60 text-sm">+993 {{userInfo.tel_phone}}</p>
          <span
            class="inline-block mt-2 px-4 py-1 rounded-full text-xs
                   bg-blue-500/20 text-blue-400"
          >
            user
          </span>
        </div>
       </div>

       <div class=" mt-10 mx-3 rounded-xl lg:w-50 py-3 lg:space-y-4  max-lg:flex font-bold max-lg:justify-around text-base lg:text-lg bg-[#1E293B]">
         <div @click="tab = value" :class="tab == value ? 'bg-sky-600 cursor-default' : ' cursor-pointer hover:border'" class=" h-10 lg:h-13  rounded-2xl text-center flex justify-start items-center gap-2 px-3 p-1" v-for="value in ['user','settings','orders']">
          <Iconic :params="iconParams(value,' size-4 lg:size-8','none','white')" class=" lg:ml-5" />
          {{ value }}
        </div>
        <UiButton :color="'red'" :name="'Logout'" class=" mx-auto" @action="logout"/>
       </div>
    </section>

    <section class=" flex-1 rounded-3xl backdrop-blur-xl p-4 mt-5 mx-5 lg:p-10 space-y-4 bg-[#1E293B]">
      <ModalUpdateProfil v-if="tab == 'user'"/>
      <ModalUpdatePassword v-if="tab == 'settings'"/>
      <UiOrderList v-if="tab == 'orders'"/>
    </section>

  </div>
  </div>
</template>

<script setup>
import { useUserStore } from '~/store/user'

    definePageMeta({
    middleware:'auth-user',
    layout: 'user',
  })

const user = useUserStore()
const userInfo = ref([])
const tab = ref('user')

const logout = () => {
    user.token = ''
    user.fanGame = []
    user.cart = []
    navigateTo('/user/home')
  }



onMounted( async () => {
  userInfo.value = await user.getUser()
})
</script>
