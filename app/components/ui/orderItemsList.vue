<template>
  <div class=" bg-[#161e2d] w-full h-100 overflow-y-scroll p-5 space-y-5 my-5 animate-transform">
    <section class=" bg-[#1E293B] gap-2 p-2 lg:gap-5 grid grid-cols-2 lg:p-5">
      <p class=" text-slate-400">Order date</p>
      <p class=" text-slate-400">Address</p>
      <p>{{ props.info.date }}</p>
      <p>{{ props.info.address }}</p>
    </section>
    <p class=" text-slate-300 lg:text-xl">Order Items:</p>
    <UserCartOrderItems :item="value" v-for="value in orderItems"/>
  </div>
</template>


<script setup>
import { useUserStore } from '~/store/user';


  const user = useUserStore()
  const props = defineProps({
    order_id:Number,
    info:Object

  })

  const orderItems = ref([])

  onMounted( async () => {
    orderItems.value = await user.getOrderById(props.order_id)
  })
</script>