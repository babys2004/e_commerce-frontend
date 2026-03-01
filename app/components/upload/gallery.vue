<template>
  <div class="relative w-full h-80 col-span-2 border-2 border-dashed rounded-xl p-3">
        <input
          type="file"
          multiple
          accept="image/*"
          class="absolute inset-0 opacity-0 cursor-pointer z-10"
          @change="handleImageUpload"
          v-if="previewImages.length < 1"
        />

        <div
        v-if="previewImages.length > 0"
          class=" relative grid grid-cols-3 h-full overflow-y-scroll"
        >
          <div   
            v-for="(img, i) in previewImages"
            :key="i"
            class="w-30 h-30  relative p-2"
          >
            <img :src="img" class="w-full h-full object-cover rounded-lg" />
            <Iconic :params="iconParams('close','size-3','black','black')" class=" absolute z-10 top-0 right-0 border rounded-full" @click="removeImage(i)" />
          </div>
        </div>
        <p v-else class=" absolute top-1/2 left-1/2 -translate-x-5 opacity-50">Images+</p>

        
      </div>
</template>

<script setup>

const emit = defineEmits(['select','check'])

const props = defineProps({
  url:{
    type:Array,
    default:[]
  }
})

const previewImages = ref([])
const selectedImages = ref([])


const removeImage = (index) => {
  previewImages.value.splice(index, 1)
  selectedImages.value.splice(index,1)
  emit('select',{files:selectedImages.value , preview : previewImages.value})
}

const handleImageUpload = (e) => {
  selectedImages.value = Array.from(e.target.files)
  selectedImages.value.forEach((file) => {
    const imgURL = URL.createObjectURL(file)
    previewImages.value.push(imgURL)
  })
  emit('select',{files:selectedImages.value , preview : previewImages.value})
}

 watch( () => props.url , () => {
  if(previewImages.value.length < 1)previewImages.value = props.url.map((i) =>{return 'http://localhost:4000/uploads/' + i})
  emit('select',{files:selectedImages.value , preview : previewImages.value})
 } )
</script>

<style scoped>
  ::-webkit-scrollbar{
  display: none;
}
</style>