<template>
  <div class=" min-h-100">
    <header class=" border-b border-slate-700 grid text-sm lg:text-base grid-cols-5">
      <p class="text-center lg:p-4  text-slate-400 font-semibold">Order id</p>
      <p class="text-center lg:p-4  text-slate-400 font-semibold">Status</p>
      <p class="text-center lg:p-4  text-slate-400 font-semibold">Price</p>
      <p class="text-center lg:p-4  text-slate-400 font-semibold">Payment</p>
      <p class="text-center lg:p-4  text-slate-400 font-semibold">Action</p>
    </header>
    <UserCartOrder :item="value" v-for="value in orders"/>
  </div>
</template>

<script setup>
import { useUserStore } from '~/store/user';

  const user = useUserStore()
  const orders = ref([])
  onMounted( async () => {
    orders.value = await user.getMyOrder() 
  })
</script>