<template>
  <div
    class="fixed inset-0 bg-black/70 flex justify-center items-start pt-30 z-50"
    @click.self="emit('closeModal')"
  >
    <div class="relative w-100 bg-white px-10 rounded-md animate-scale-in">
      <Iconic
        :params="iconParams('close','size-5','','white')"
        class="absolute px-2 py-1 rounded-sm bg-red-600 top-3 right-3"
        @click="emit('closeModal')"
      />

      <ModalLogin v-if="isLogin" @success="emit('closeModal')" />
      <ModalRegister v-else @success="emit('closeModal')" />

      <p class="text-xs my-3 text-center">
        {{ isLogin ? "You don't have any account." : "Do you have any account?" }}
        <span
          class="text-blue-600 font-bold underline cursor-pointer"
          @click="isLogin = !isLogin"
        >
          {{ isLogin ? 'Sign in' : 'Login' }}
        </span>
      </p>
    </div>
  </div>
</template>

<script setup>
const emit = defineEmits(['closeModal'])
const isLogin = ref(true)
</script>
