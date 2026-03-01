<template>
  <div @click.self="navigateTo(`/user/item/${props.item.id}`)" class=" flex items-center justify-between text-white border-b border-gray-400 p-2 hover:scale-99">
        <div class=" flex items-center w-full gap-5">
          <div class=" w-20 h-20">
            <UiImage :alt="props.item.name" :poster="props.item.poster" @click.self="navigateTo(`/user/item/${props.item.id}`)" />
          </div>
          <p class="  flex-1 text-sm md:ml-5 md:text-sm truncate">{{ props.item.name }}</p>
          <p v-if="props.item.stock == props.item.total" class=" text-nowrap text-base font-bold text-red-500">Başga ýok</p>
          <div  class=" flex justify-center text-2xl w-20 h-8 relative md:mx-5 bg-gray-700 rounded-full">
            <Page :page="{total:props.item.total , custom : props.item.stock}" @change-page="(i) => {props.item.stock += i , user.updateStock(props.item.id,props.item.stock)}">
              {{ props.item.stock }}
            </Page>
          </div>  
          <p>{{ props.item.price * props.item.stock }} TMT</p>
      <Iconic :params="iconParams('delete','size-6','none','red')"  @click="user.toggleCart(props.item.id)"/>
    </div>
      </div>
</template>
<script setup>

  import { useUserStore } from '~/store/user';

  const user = useUserStore()

  const props = defineProps({
    item:Object
  })
</script>