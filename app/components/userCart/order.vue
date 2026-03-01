<template>
  <div class=" border-b border-gray-700 max-h-150 overflow-y-scroll">
    <div class="  grid grid-cols-5 items-center max-lg:py-2"> 
      <p class="text-center lg:p-4 text-cyan-400 font-semibold font-mono">{{props.item.id}}</p>
      <p class=" m-auto"> 
      <button class="px-3 py-1 rounded-full text-xs lg:text-sm font-semibold " :class="statusColor"> 
      {{ props.item.status }}
      </button>
      </p>
      <p class="text-center lg:p-4 text-white max-lg:text-xs font-bold">{{props.item.totalprice}}</p>
      <p class="text-center lg:p-4 text-slate-300 max-lg:text-xs font-semibold">{{props.item.payment}}</p>
      <p class="text-center lg:p-4 text-cyan-400 font-semibold text-xs lg:text-sm  hover:underline cursor-pointer" @click="orderItems = !orderItems">{{ orderItems ? 'Hide items' : 'View items'}}</p>
    </div>
    <OrderItemsList :info="{date:props.item.create_date , address:props.item.address }" :order_id="props.item.id"  v-if="orderItems"/>
  </div>
</template>

<script setup>
import OrderItemsList from '../ui/orderItemsList.vue'


  const props = defineProps({
    item:Object
  })

  const orderItems = ref(false)

  const statusColor = computed(() => {
  switch (props.item.status) {
    case 'completed':
      return 'bg-green-500/20 text-green-400'
    case 'cancelled':
      return 'bg-red-500/20 text-red-400'
    default:
      return 'bg-blue-500/20 text-blue-400'
  }
})
</script>