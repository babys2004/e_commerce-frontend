<template>
  <div>
    <p class="text-sm font-semibold mb-4 block">Categories</p>
    <div ref="dropdownRef" class="relative">
      <div
        class="flex gap-2 p-2 rounded-xl border bg-white cursor-pointer h-12.5 overflow-x-scroll"
        @click.stop="open = !open , getCategory()"
      >
        <span
          v-for="cat in selectedCategoryObjects"
          :key="cat.id"
          class="p-4 bg-blue-600 text-white rounded-full flex items-center gap-1 text-sm text-nowrap"
        >
          {{ cat.name }}
          <!-- Use a button type "button" to prevent potential form submission issues -->
          <button type="button" @click.stop="removeCategory(cat.id)">×</button>
        </span>

        <span v-if="!selectedCategoryObjects.length" class="text-gray-400">
          Select categories...
        </span>
      </div>

      <div
        v-if="open"
        class="absolute left-0 right-0 mt-1 bg-white border rounded-xl shadow-lg max-h-48 overflow-auto z-50"
      >
        <div
          v-for="cat in categories"
          :key="cat.id"
          @click.stop="toggleCategory(cat.id)"
          class="px-4 py-2 cursor-pointer hover:bg-gray-100 flex justify-between items-center"
        >
          <span>{{ cat.name }}</span>
          <!-- A simple checkmark icon can be nicer than the text '✔' -->
          <svg v-if="isSelected(cat.id)" xmlns="www.w3.org" class="h-4 w-4 text-blue-600" viewBox="0 0 20 20" fill="currentColor">
            <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
          </svg>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>

const { $api } = useNuxtApp();

const emit = defineEmits(['update:modelValue']); 

const props = defineProps({
  modelValue: {
    type: Array,
    default: () => []
  }
});

const dropdownRef = ref(null);
const open = ref(false);
const categories = ref([]);
const selectedCategoryIds = ref([]);

const isSelected = (id) => selectedCategoryIds.value.includes(id);

const toggleCategory = (id) => {
  if (isSelected(id)) {
    selectedCategoryIds.value = selectedCategoryIds.value.filter(c => c !== id);
  } else {
    selectedCategoryIds.value.push(id);
  }
};

const removeCategory = (id) => {
  selectedCategoryIds.value = selectedCategoryIds.value.filter(c => c !== id);
};

const selectedCategoryObjects = computed(() => {
  return selectedCategoryIds.value.map(id =>
    categories.value.find(cat => cat.id === id)
  ).filter(Boolean);
});


const handleClickOutside = (e) => {
  if (dropdownRef.value && !dropdownRef.value.contains(e.target)) {
    open.value = false;
  }
};

const getCategory = async () => {
  try {
    const res = await $api.get('/category'); 
    categories.value = res.data;
  } catch (error) {
    console.error("Failed to fetch categories:", error);
  }
};

onMounted(() => {
  window.addEventListener("click", handleClickOutside);
  getCategory();
});

onBeforeUnmount(() => {
  window.removeEventListener("click", handleClickOutside);
});

watch( () => selectedCategoryIds.value.length, () => {
   emit("update:modelValue", selectedCategoryIds.value);
});
watch( () => props.modelValue, () => {
  props.modelValue.map(val => {
    if (!selectedCategoryIds.value.includes(val)) {
      selectedCategoryIds.value.push(val.id);
    }
  });
}, { immediate: true });


</script>

<style scoped>
  ::-webkit-scrollbar{
    display: none;
  }
</style>