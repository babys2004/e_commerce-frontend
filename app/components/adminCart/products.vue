<template>
  <div class="flex h-22 px-4 gap-x-4 items-center border-b-2 hover:bg-gray-200 " >
    <div class="basis-[80px]">
      <UiImage v-if="props.item.poster" class="w-[60px] h-[60px] mx-auto object-cover" :alt="props.item.name" :poster="props.item.poster" />
      <!-- <img  :src="'http://localhost:4000/uploads/' + props.item.poster"/> -->
      <Iconic v-else :params="iconParams('no_image','size-15','none','black')"/>
    </div>

    <p class="basis-2/6 truncate">{{ props.item.name }}</p>

    <p class="basis-2/6"><span v-for="(cat,i) in props.item.categories" :key="i">{{ cat }} {{ i !== props.item.categories.length - 1 ? ' , ' : '' }}</span></p>

    <p class="basis-1/6">{{ props.item.price }} man</p>
    <p class="basis-1/6 pl-5">{{ props.item.stock }}</p>

    <div class="basis-1/6 flex justify-around">
      <button @click="navigateTo(`/admin/edit/${props.item.id}`)" class="hover:opacity-70">
        <Iconic :params="iconParams('edit','size-8','blue')" />
      </button>

    </div>
  </div>
</template>

<script setup>
  const props = defineProps({
    item:Object
  })

  const emit = defineEmits(['deleteModal'])
</script>