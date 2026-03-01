<template>
  <div class="h-full w-full p-1 relative">
    <div class=" absolute rounded-2xl bg-gradient-to-br from-white to-80% to-black opacity-40 h-full w-full -z-10 blur-xs">
    </div>
    <div class=" fon-linear h-full rounded-2xl overflow-y-scroll">
      <div v-if="user.cartLength > 0" class=" p-5 space-y-5 rounded-2xl mt-1 ml-1">
        <UiLoading v-if="user.loading" />
        <UserCart v-else :item="value" v-for="value in user.cart" />
        <p class=" text-xl float-left text-white">Jemi: {{ totalPrice }} TMT</p>
        <UiButton :color="'green'" :name="'Sargyt Et'" class=" float-right" @action="showForm = true"/>
      </div>
    <div v-else class="h-full rounded-2xl ml-1 mt-1 flex flex-col items-center justify-center gap-3">
      <p class="text-white text-2xl font-semibold">Sargyt ýok</p>
    </div>

    </div>
    <ModalForm 
    v-if="showForm"
    @close="showForm = false"
    @submit="(form) => {showForm = false,user.createOrder(form.address,form.payment,totalPrice.value)}"
  />
  </div>
  
</template>

<script setup>
import { useUserStore } from '~/store/user';
definePageMeta({
    middleware:'auth-user',

    layout: 'user',
  })

  const showForm = ref(false)
  const totalPrice = ref(0)

  const user = useUserStore()

  onMounted(async () => {
    if(user.token){
      await user.getOrderCart()
      totalPrice.value = computed(() => user.cart.reduce((sum, el) => sum + el.price * el.stock, 0))
    }
    
  })
  
</script>


<style>
::-webkit-scrollbar {
  display: none;   
}
</style>