<template>
  <div 
  class="relative  border-2 border-dashed rounded-xl p-10 flex items-center justify-around "
  :class="props.label == 'Disk' ? 'w-60 h-60' : 'w-80 h-60 '"
  >    
    <input
      type="file"
      multiple
      accept="image/*"
      class="absolute inset-0 opacity-0 cursor-pointer z-10"
      @change="handlePosterUpload"
    />

      <img v-if="preview" :src="preview" class="w-full h-full rounded-lg object-contain" />  

    <p
      v-else
      class=" text-gray-500 "
    >
      + {{ props.label }}
    </p>
  </div>
</template>

<script setup>
  
const preview = ref(null)

const emits = defineEmits(['select'])

const props = defineProps({
  url:{
    type:String,
    default:''
  },
  label:{
    type:String,
    default:''
  }
})

const handlePosterUpload = (e) => {
  const file = e.target.files[0]
  preview.value = URL.createObjectURL(file)
  emits('select',file)
}

watch(() => props.url , () => {
  if(!preview.value){ preview.value = 'http://localhost:4000/uploads/' + props.url}
})

</script>