<template>
  <div class="fixed inset-0 bg-black/60 flex items-center justify-center z-50" @click.self="$emit('close')">
    <div class="bg-white rounded-2xl p-6 w-full max-w-md space-y-4 animate-scale-in">

      <h2 class="text-xl font-bold">Sargyt maglumatlary</h2>

      
      <SelectPayment v-model="form.payment"/>
      <textarea v-model="form.address" placeholder="Salgy" class="input min-h-30 pt-1"></textarea>

      <div class="flex justify-end gap-3 pt-2">
        <button class="px-4 py-2" @click="$emit('close')">Ýatyr</button>
        <button
          class="bg-green-700 text-white px-5 py-2 rounded"
          @click="submit"
        >
          Tassyklamak
        </button>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
const emit = defineEmits(['close', 'submit'])

const form = ref({
  address: '',
  payment:''
})

const submit = () => {
  emit('submit', form.value)
}
</script>
