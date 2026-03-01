<template>
  <div>
    <p class="text-sm font-semibold mb-4">About game</p>
    <textarea 
      class="h-50 w-full border outline-none p-2"
      :value="props.modelValue"
      @input="emit('update:modelValue', $event.target.value)"
    ></textarea>
  </div>
</template>

<script setup>
  const emit = defineEmits(['update:modelValue']);
  const props = defineProps({
    modelValue: String
  })
</script>
