<template>
  <div class="flex text-center h-25 items-center border-b py-3" >
        <div class="basis-1/6">
          <UiImage class="h-20 mx-auto object-contain" :alt="props.item.name" :poster="props.item.poster"/>
        </div>

        <p class="basis-2/6 border-x truncate px-2">{{ props.item.name }}</p>

        <p class="basis-1/6">{{ props.item.stock }}</p>

        <p class="basis-1/6 border-x">{{ props.item.price }} man</p>

        <p class="basis-1/6 font-semibold">
          {{ props.item.price * props.item.stock }} man
        </p>
      </div>
</template>

<script setup>
  const props = defineProps({
    item:Object
  })
</script>