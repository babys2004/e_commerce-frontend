<template>
  <div class="relative" :style="{ width }">
    <!-- Trigger -->
    <div
      class="select-box"
      @click="open = !open"
    >
      {{ modelValue || placeholder}}
    </div>

    <!-- Dropdown -->
    <div
      v-if="open"
      class="dropdown"
    > 
      <div
        v-for="opt in options"
        :key="opt"
        class="dropdown-item"
        @click="choose(opt)"
      >
        {{ opt }}
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
const props = defineProps({
  modelValue: {
    type: [String,Number],
    default: ""
  },
  options: {
    type: Array,
    required: true
  },
  placeholder: {
    type: String,
    default: "Select an option"
  },
  width: {
    type: String,
    default: "150px"
  }
});
const emit = defineEmits(["update:modelValue"]);

const open = ref(false);

function choose(v) {
  emit("update:modelValue", v);
  open.value = false;
}
</script>

<style scoped>
.select-box {
  background: white;
  border: 2px solid #d1d5db;
  padding: 8px 12px;
  border-radius: 12px;
  cursor: pointer;
  font-weight: 500;
  color: #374151;
  box-shadow: 0 1px 2px rgba(0,0,0,0.05);
  transition: 0.15s;
}
.select-box:hover {
  box-shadow: 0 4px 8px rgba(0,0,0,0.12);
}
.select-box:focus {
  outline: none;
}

.dropdown {
  position: absolute;
  margin-top: 6px;
  width: 100%;
  background: white;
  border-radius: 12px;
  border: 1px solid #d1d5db;
  box-shadow: 0 4px 15px rgba(0,0,0,0.12);
  max-height: 180px;      /* ✔ dropdown BOÝUNY */
  overflow-y: auto;       /* ✔ scroll */
  z-index: 100;
  animation: fadeIn 0.15s ease;
}

.dropdown-item {
  padding: 10px 12px;     /* ✔ option BOÝUNY */
  cursor: pointer;
  font-weight: 500;
  color: #374151;
}
.dropdown-item:hover {
  background: #f3f4f6;
}

/* Small animation */
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(-4px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
