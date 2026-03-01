<template>
  <div class="h-screen  lg:p-2 fon-linear w-screen overflow-hidden">
    <div class=" lg:p-5  h-full flex lg:isolate lg:inset-shadow-sm inset-shadow-gray-500 rounded-lg overflow-hidden gap-x-5">
        <NavbarUser class="hidden lg:block"/>
      <div class=" fixed top-0 h-full w-full z-20  transition-all duration-300 lg:hidden" :class="user.mobileNavbar ? 'visible bg-black/40' : 'invisible'">
        <NavbarMobileUser :class="user.mobileNavbar ? '' : '-translate-x-full'" />
      </div>
      <HeaderUser  class=" lg:hidden"/>
      <div class=" flex-1 mt-20 lg:mt-0">
        <slot>
        </slot>
      </div>
    </div>
    <ModalAuth @close-modal="() => {user.showLogin = false}" v-if="user.showLogin" />
  </div>
</template>

<script setup>
import { useUserStore } from '~/store/user'
  const user = useUserStore()
</script>

<style>
  ::-webkit-scrollbar {
    display: none;   
  }
</style>
