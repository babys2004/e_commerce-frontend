<template>
  <div class=" isolate grid gap-10 grid-cols-2 sm:grid-cols-3 md:grid-cols-4  py-10 px-5  ">
    <UserCartItem :cart="cartInfo(value.poster,value.price,value.name,value.categories,value.id)" v-for="value in props.list"/>
  </div>
</template>


<script setup>


  const props = defineProps({
    list:{
      type:Array,
      default:[]
    }
  })
</script>