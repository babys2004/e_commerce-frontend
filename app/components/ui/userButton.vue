<template>
  <button 
    @click="emit('action')" 
    class="relative shadow-custom rounded-sm p-2 flex items-center gap-2 hover:opacity-80 transition-opacity"
  >
    
    
    <Iconic 
      v-if="iconName" 
      :params="iconParams(iconName, 'size-7', 'none', 'white')" 
    />
    <slot></slot>
    <span v-if="name">{{ name }}</span>
  </button>
</template>

<script setup>

const emit = defineEmits(['action'])

const props = defineProps({
  name: {
    type: String,
    default: ''
  },
  iconName: {
    type: [String, Boolean],
    default: false
  }
})

</script>
