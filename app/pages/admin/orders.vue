<template>
  <div class=" h-full flex flex-col">

    <header class="flex justify-between text-center border p-2 rounded-t-2xl bg-white sticky top-0">
      <p class="basis-1/6 font-semibold">User</p>
      <p class="basis-1/6 font-semibold">Number</p>
      <p class="basis-1/6 font-semibold">Order ID</p>
      <p class="basis-1/6 font-semibold">Create date</p>
      <p class="basis-1/6 font-semibold">Address</p>
      <p class="basis-1/6 font-semibold">Payment</p>
      <p class="basis-1/6 font-semibold">Status</p>
      <p class="basis-1/6 font-semibold">Items</p>
    </header>

    <div class="border rounded-b-md overflow-y-scroll h-full">
      <AdminCartOrder :item="value" :key="value.id"  v-for="value in orders" @show-order="(i) => {showItem = i.valid , getOrderList(i.order_id) }" @change-status="(i) => {updateStatus(i.order_id,i.status)}"/>
      <ModalOrders v-if="showItem" :item="order_items" @close-order="() => (showItem = false)" />
    </div>
  </div>
</template>

<script setup>
import { useAdminStore } from '~/store/admin'
  const admin = useAdminStore()
  const {$api} = useNuxtApp()
  const order_items = ref([])
  const orders = ref([])
  const showItem = ref(false)
  const updateStatus = async (order_id,status) => {  
    const result = await  $api.patch(`/orders/${order_id}`,{status:status},{headers:{'Authorization' : `Bearer ${admin.token}`}})
    return result.data
  } 

  const getOrderList = async (id) => {
    order_items.value = await admin.getOrder(id)
  }

  definePageMeta({
    layout: 'admin',
    middleware: ['auth-admin']
  })

  onMounted( async () => {
    orders.value = await admin.getAllOrder()
  })


</script>
