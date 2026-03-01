<template>
  <div>

    <div ref="dropdownRef" class="relative ">
      <!-- Selected -->
      <div
        class="flex items-center gap-2 rounded-xl bg-white cursor-pointer h-12"
        @click.stop="open = !open"
        
      >
        <span
          class=" w-22 py-1 rounded-full text-sm text-white"
          :class="badgeClass(modelValue)"
        >
          {{ modelValue }}
        </span>
      </div>
      <div
        v-if="open"
        class="absolute -left-0.5 top-10 w-20 mt-1 text-sm bg-white border border-gray-500 rounded-xl shadow-lg z-50 overflow-hidden"
      >
        <div
          v-for="item in statuses"
          :key="item"
          @click.stop="selectStatus(item)"
          class=" w-full text-center py-2 cursor-pointer hover:bg-gray-200 border-b border-gray-400"
        >
          <span class="capitalize">{{ item }}</span>

        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const emit = defineEmits(['update:modelValue'])

defineProps({
  modelValue: {
    type: String,
    default: 'pending'
  }
})


const statuses = ['pending', 'completed', 'cancelled']

const open = ref(false)
const dropdownRef = ref(null)

const selectStatus = (value) => {
  emit('update:modelValue', value)
  open.value = false
}

const badgeClass = (status) => {
  if (status === 'completed') return 'bg-green-500'
  if (status === 'cancelled') return 'bg-red-500'
  return 'bg-gray-400'
}

const handleClickOutside = (e) => {
  if (dropdownRef.value && !dropdownRef.value.contains(e.target)) {
    open.value = false
  }
}


onMounted(() => {
  window.addEventListener('click', handleClickOutside)
})

onBeforeUnmount(() => {
  window.removeEventListener('click', handleClickOutside)
})
</script>
