<template>
  <div>
    <input
      :value="props.modelValue"
      @input="emit('update:modelValue', $event.target.value)"
      :type="hidePass ? 'password' : 'text'"
      class="input"
    >
  </div>
</template>

<script setup>
  const props = defineProps({
    modelValue: String | Number,
  });

  const hidePass = ref(false)

  const emit = defineEmits(['update:modelValue']);
</script>


<style scoped>
  .input {
  border: 1px solid #d1d5db; 
  padding: 8px 12px;           
  border-radius: 4px;          
  outline: none;
  transition: all 0.2s ease;
}

.input:focus {
  border-color: #60a5fa;       
  box-shadow: 0 0 0 3px rgba(96, 165, 250, 0.4); 
}
</style>