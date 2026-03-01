<template>
  <div class="fixed w-full h-full left-0 top-0 bg-black/60 flex items-center justify-center" @click.self="emit('closeOrder')">
    <div class=" bg-white rounded-md px-1 h-[600px] w-[700px] overflow-y-scroll flex flex-col animate-scale-in">
  
      <div class="flex text-center border-b py-2 font-semibold bg-gray-100 sticky pt-5 top-0 z-10">
        <p class="basis-1/6">Image</p>
        <p class="basis-2/6 border-x">Name</p>
        <p class="basis-1/6">Stock</p>
        <p class="basis-1/6 border-x">Price</p>
        <p class="basis-1/6">Total</p>
      </div>

      <div class=" flex-1">
        <AdminCartOrderItem :item="value" v-for="value in props.item"/>
      </div>

      <div class=" text-end bg-white border-t pb-5 sticky bottom-0">
        <div class="flex justify-between text-lg mb-3">
          <p>Total price</p>
          <p class="font-bold">{{ totalPrice }} man</p>
        </div>

        <button class=" py-2 px-5 bg-red-500 hover:bg-red-400 rounded text-white font-bold" @click="emit('closeOrder')" >
          Close
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useAdminStore } from '~/store/admin'
const admin = useAdminStore()

const emit = defineEmits(['closeOrder'])

const props = defineProps({
  item:Array
})

const totalPrice = computed(() => props.item.reduce((sum, el) => sum + el.price * el.stock, 0))

</script>

<style>
::-webkit-scrollbar {
  width: 9px;
  height: 9px;
}
::-webkit-scrollbar-track {
  background: transparent;
  border-radius: 10px;
}
::-webkit-scrollbar-thumb {
  background: #888;
  border-radius: 5px;
}
::-webkit-scrollbar-thumb:hover {
  background: #555;
}
</style>
