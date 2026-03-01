<template>
  <div class="relative px-5 py-3 border-b border-neutral-700 cursor-pointer group" @click="navigateTo(`/admin/${routeName}`)" >

      <div class="absolute inset-0 bg-white rounded-r-xl transition-all duration-300" :class="routeName === route.path.split('/')[2] ? 'opacity-100' : 'opacity-0 group-hover:opacity-20'" ></div>

      <p class="relative z-10 font-medium transition-all duration-300" :class="routeName === route.path.split('/')[2] ? 'text-neutral-800' : 'text-white group-hover:text-gray-200'" > {{ routeName }} </p>

      <div class="absolute top-1/2 -translate-y-1/2 h-8 w-1 bg-white rounded-l-full transition-all duration-300" :class="routeName === route.path.split('/')[2] ? 'opacity-100 right-0' : 'opacity-0 right-0 group-hover:opacity-40'" ></div>

    </div>
</template>

<script setup>
  const props = defineProps({
    routeName:String
  })

  const route = useRoute()
</script>