<template>
  <div>
    <p class="text-sm font-semibold mb-4 block">Publisher</p>

    <div ref="dropdownRef" class="relative">

      <div
        class="flex gap-2 p-2 rounded-xl border bg-white cursor-pointer h-12.5 overflow-x-scroll"
        @click.stop="open = !open"
      >
        <span
          v-if="selectedCategoryObject"
          class="p-4 bg-blue-600 text-white rounded-full flex items-center gap-1 text-sm text-nowrap"
        >
          {{ selectedCategoryObject.name }}
          <button type="button" @click.stop="removeCategory()">×</button>
        </span>

        <span v-else class="text-gray-400">
          Select publisher...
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

          <!-- CHECKMARK -->
          <svg
            v-if="selectedCategoryId === cat.id"
            xmlns="http://www.w3.org/2000/svg"
            class="h-4 w-4 text-blue-600"
            viewBox="0 0 20 20"
            fill="currentColor"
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
import { ref, computed, watch, onMounted, onBeforeUnmount } from "vue";
const { $api } = useNuxtApp();

// -------- Props / Emit --------
const emit = defineEmits(["update:modelValue"]);
const props = defineProps({
  modelValue: {
    type: Number,  // tek id
    default: null
  }
});

// -------- State --------
const open = ref(false);
const dropdownRef = ref(null);
const categories = ref([]);

const selectedCategoryId = ref(null);

// -------- Functions --------
const toggleCategory = (id) => {
  selectedCategoryId.value = id;
  open.value = false;
};

const removeCategory = () => {
  selectedCategoryId.value = null;
};

const selectedCategoryObject = computed(() => {
  return categories.value.find(cat => cat.id === selectedCategoryId.value) || null;
});

const getPublishers = async () => {
  try {
    const res = await $api.get("/publisher");
    categories.value = res.data;
  } catch (err) {
    console.error("Failed to load publishers:", err);
  }
};

const handleClickOutside = (e) => {
  if (dropdownRef.value && !dropdownRef.value.contains(e.target)) {
    open.value = false;
  }
};

onMounted(() => {
  window.addEventListener("click", handleClickOutside);
  getPublishers();
});

onBeforeUnmount(() => {
  window.removeEventListener("click", handleClickOutside);
});

watch(
  () => selectedCategoryId.value,
  () => {
    emit("update:modelValue", selectedCategoryId.value);
  }
);

watch(
  () => props.modelValue,
  (newVal) => {
    if (props.modelValue !== selectedCategoryId.value) {
      selectedCategoryId.value = props.modelValue;
    }
  },
  { immediate: true }
);
</script>

<style scoped>
::-webkit-scrollbar {
  display: none;
}
</style>
