<template>
  <div>
    <p class="text-sm font-semibold mb-3">Release Date </p>
    <div class="flex gap-3">

      <!-- DAY -->
      <SelectDateType
        v-model="day"
        :options="days"
        placeholder="Day"
        width="90px"
      />

      <!-- MONTH -->
      <SelectDateType
        v-model="month"
        :options="months.map(m => m.name)"
        placeholder="Month"
        width="110px"
      />

      <!-- YEAR -->
      <SelectDateType
        v-model="year"
        :options="years"
        placeholder="Year"
        width="110px"
      />
    </div> 
  </div> 
</template>

<script setup>  

const day = ref("");
const month = ref("");
const year = ref("");

const emit = defineEmits(["update:modelValue"]);

// Day
const days = Array.from({ length: 31 }, (_, i) => i + 1);

// Month (id + name)
const months = [
  { id: 1, name: "Jan" },
  { id: 2, name: "Feb" },
  { id: 3, name: "Mar" },
  { id: 4, name: "Apr" },
  { id: 5, name: "May" },
  { id: 6, name: "Jun" },
  { id: 7, name: "Jul" },
  { id: 8, name: "Aug" },
  { id: 9, name: "Sep" },
  { id: 10, name: "Oct" },
  { id: 11, name: "Nov" },
  { id: 12, name: "Dec" } 
];

// Year
const years = Array.from({ length: 80 }, (_, i) => 2025 - i);

const props = defineProps({
  modelValue: {
    type: String,
    default: ""
  }
});

watch([day, month, year ], () => {
    if(day.value && month.value && year.value){
      const dd = String(day.value).padStart(2, "0");
      const monthObj = months.find(m => m.name === month.value);
      const mm = String(monthObj.id).padStart(2, "0");
      emit("update:modelValue", `${year.value}-${mm}-${dd}`);
    }
  }
);

watch(() => props.modelValue , () => {
  day.value = props.modelValue ? props.modelValue.split("-")[2] : "";
  year.value = props.modelValue ? props.modelValue.split("-")[0] : "";
  const monthNum = props.modelValue ? Number(props.modelValue.split("-")[1]) : "";
  month.value = monthNum ? months.find(m => m.id === monthNum).name : "";
  
  
})



</script>
