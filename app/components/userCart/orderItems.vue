<template>
  <div class=" bg-[#1E293B] grid grid-cols-5 items-center w-full text-center">
    <div class=" lg:w-25 lg:h-30 p-3">
      <UiImage :alt="props.item.name" :poster="props.item.poster"/>
    </div>
    <!-- <img :src="'http://localhost:4000/uploads/' + props.item.poster" class=" lg:w-25 lg:h-30 p-3 object-cover" alt=""> -->
    <p class=" max-lg:text-xs">{{props.item.name}}</p>
    <p class=" text-gray-400 max-lg:text-xs">{{props.item.price}} TMT</p>
    <p class=" text-gray-400 max-lg:text-xs">{{props.item.stock}}</p>
    <p class=" text-cyan-400 font-bold max-lg:text-xs">{{props.item.price * props.item.stock}} TMT</p>
  </div>
</template>

<script setup>
  const props = defineProps({
    item:Object
  })
</script>