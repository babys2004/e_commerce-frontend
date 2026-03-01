<script setup>
import { useUserStore } from '~/store/user';

  const user = useUserStore()
  const props = defineProps({
    cart : Object
  })

</script>


<template>
  <div class="relative flex max-w-80 max-h-90 flex-col rounded-3xl p-3 lg:p-4 text-white font-game bg-[#1a2431]/50 transition-all duration-300 shadow-custom shadow-lg hover:shadow-2xl hover:shadow-cyan-500/20 border border-white/5">  
    <div class="relative aspect-[4/5] w-full rounded-2xl overflow-hidden mb-3">
      <Iconic 
        :params="iconParams(user.checkFavorites(props.cart.id) ? 'favourite' : 'like', 'size-5', 'none', 'white')"  
        class="fon-linear absolute p-2.5 right-0 top-0 rounded-bl-2xl z-10 cursor-pointer hover:scale-110 transition-transform" 
        @click.stop="user.toggleFavourite(props.cart.id)"
      />
      
      <UiImage :alt="props.cart.name" :poster="props.cart.poster" @click="navigateTo(`/user/item/${props.cart.id}`)" />
    </div>

    <div class="flex flex-col gap-1 lg:gap-2">
      <p class="font-bold text-sm md:text-base lg:text-lg truncate leading-tight">
        {{ props.cart.name }}
      </p>
      
      <p class="text-[10px] md:text-xs text-gray-400 truncate">
        <span v-for="(value, i) in props.cart.category" :key="i">
          {{ value }}{{ i !== props.cart.category.length - 1 ? ', ' : '' }}
        </span>
      </p>

      <div class=" pt-2 flex items-center justify-between">
        <span class="text-sm md:text-base font-semibold text-cyan-400">
          {{ props.cart.price }} <small class="text-[10px]">TMT</small>
        </span>
      </div>
    </div>

    <Iconic 
      @click.stop="user.toggleCart(props.cart.id)" 
      :params=" iconParams( user.checkCards(props.cart.id) ? 'cart_remove' : 'cart_add','size-5','none')" 
      class="absolute bottom-0 right-0 p-3 lg:p-4 rounded-tl-2xl rounded-br-3xl transition-colors cursor-pointer shadow-[-4px_-4px_15px_rgba(0,0,0,0.3)]" 
      :class="user.checkCards(props.cart.id) ? 'bg-red-600 hover:bg-red-700' : 'bg-sky-600 hover:bg-sky-700'"
    />
  </div>
</template>
