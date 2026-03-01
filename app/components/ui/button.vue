<template>
    <button :style="classList" class=" text-nowrap opacity-90 hover:opacity-60 active:opacity-100 text-white flex items-center gap-2 justify-center  px-5 h-10  max-lg:text-sm rounded-full  transition" @click="emit('action')" >
      {{props.name}} 
    </button>
</template>


<script setup>
  const emit = defineEmits(['action'])
  const props = defineProps({
    color:{
      type:String,
      default:'stone'
    },
    name:String
  })

  const classList = computed(() => { return ` background-color:${props.color}`})

</script>