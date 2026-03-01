<template>
   <div class="flex justify-between text-center items-center h-20 border-b px-2 " >
        <p class="basis-1/6">{{ props.item.name }}</p>

        <p class="basis-1/6 text-nowrap">
          +993 {{ props.item.tel_phone }}
        </p>

        <p class="basis-1/6">
          {{ props.item.id }}
        </p>

        <p class="basis-1/6 truncate">
          {{ props.item.create_date }}
        </p>

        <p class="basis-1/6 truncate">
          {{ props.item.address }}
        </p>

        <p class="basis-1/6 truncate">
          {{ props.item.payment }}
        </p>

        <SelectStatus :class=" props.item.status !== 'pending' ? 'pointer-events-none'  :  ''" @update:model-value="(modelValue) => { emit('changeStatus',{ order_id:props.item.id , status:modelValue }) }" v-model="props.item.status" class="basis-1/6 flex items-center justify-center cursor-pointer" />
        
        <p class="basis-1/6">
          <button
            class="text-white bg-green-500 font-bold px-3 py-1 rounded hover:opacity-70"
            @click="emit('showOrder',{valid:true , order_id : props.item.id})"
          >
            Show
          </button>
        </p>

        
      </div>
</template>


<script setup>

const props = defineProps({
  item:Object
})

  const emit = defineEmits(['showOrder','changeStatus'])

</script>