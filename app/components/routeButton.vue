<template>
  <li 
    @click="navigateTo(`/user${routePath}`)"
    class="group relative cursor-pointer flex items-center gap-x-4 p-2 lg:p-3 rounded-2xl transition-all duration-300 overflow-hidden"
    :class="route.path.includes(routePath) 
      ? 'bg-white/10 shadow-[0_0_20px_rgba(0,0,0,0.2)] shadow-sky-500/20 text-sky-400' 
      : 'hover:bg-white/5 text-gray-400 hover:text-white'"
  >
    <div class="relative">
      <Iconic :params="iconParams(props.iconName,'size-8','none', route.path.includes(routePath) ? '#38bdf8' : 'white')" class=" scale-75 lg:scale-100 group-hover:scale-75"/>
    </div>
    <slot></slot>
    <span class="font-semibold text-sm md:text-lg">{{props.name}}</span>
    <div v-if="route.path.includes(routePath)" class="absolute left-0 w-1 h-6 bg-sky-500 rounded-r-full"></div>
    </li>
</template>

<script setup>
  const route = useRoute()

  const props = defineProps({
    iconName: String,
    name:String,
    route:String
  })

  const routePath = computed(() => { return `/${props.route}`})
</script>