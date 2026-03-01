<template>
  <div>
    <p class="text-sm font-semibold mb-4">Payment method</p>

    <div ref="dropdownRef" class="relative">

      <!-- SELECT -->
      <div
        class="flex gap-2 p-2 rounded-xl border bg-white cursor-pointer h-12 items-center"
        @click.stop="open = !open"
      >
        <span
          v-if="selectedPayment"
          class="px-4 py-2 bg-blue-600 text-white rounded-full text-sm flex items-center gap-2"
        >
          {{ selectedPayment.name }}
          <button @click.stop="removePayment">×</button>
        </span>

        <span v-else class="text-gray-400">
          Select payment method...
        </span>
      </div>

      <!-- DROPDOWN -->
      <div
        v-if="open"
        class="absolute left-0 right-0 mt-1 bg-white border rounded-xl shadow-lg max-h-48 overflow-auto z-50"
      >
        <div
          v-for="method in methods"
          :key="method.id"
          @click.stop="selectPayment(method)"
          class="px-4 py-2 cursor-pointer hover:bg-gray-100 flex justify-between items-center"
        >
          <span>{{ method.name }}</span>

          <!-- CHECK -->
          <svg
            v-if="modelValue === method.id"
            class="h-4 w-4 text-blue-600"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path fill-rule="evenodd"
              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
              clip-rule="evenodd" />
          </svg>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'

const emit = defineEmits(['update:modelValue'])
const props = defineProps({
  modelValue: [String, Number]
})

const open = ref(false)
const dropdownRef = ref(null)

/* TÖLEG GÖRNÜŞLERI */
const methods = [
  { id: 'kart', name: 'Kartdan töleg' },
  { id: 'nagt', name: 'Nagt töleg' }
]

const selectPayment = (method) => {
  emit('update:modelValue', method.id)
  open.value = false
}

const removePayment = () => {
  emit('update:modelValue', null)
}

const selectedPayment = computed(() =>
  methods.find(m => m.id === props.modelValue)
)

const handleClickOutside = (e) => {
  if (dropdownRef.value && !dropdownRef.value.contains(e.target)) {
    open.value = false
  }
}

onMounted(() => window.addEventListener('click', handleClickOutside))
onBeforeUnmount(() => window.removeEventListener('click', handleClickOutside))
</script>

<style scoped>
::-webkit-scrollbar {
  display: none;
}
</style>
