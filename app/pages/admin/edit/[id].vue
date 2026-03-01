<template>
  <div class=" p-10 flex gap-10 w-full">
    <UiGoBack/>
    <section class=" grid gap-10 items-center">  
      
      <UploadImage :label="'Disk'" :url="product.poster" @select="(file) => setDisk(file)"/>
      <UploadImage :label="'Poster'" :url="product.second_poster" @select="(file) => {setPoster(file)}" />
      <UploadGallery :url="product.image_url" @select="(files) => {setImages(files)}"/>
    </section>
    <section  class="flex flex-col gap-3 border bg-white w-full rounded-2xl shadow-xl p-6">
      <UiInput :label="'Name'"  v-model="product.name" @update:model-value="(i) =>product.name = i"/>
      <UiInput :label="'Price'" :type="'number'"  v-model="product.price" @update:model-value="(i) =>product.price = i"/>
      <UiInput :label="'Stock'" :type="'number'"  v-model="product.stock" @update:model-value="(i) =>product.stock = i"/>
      <UiInput :label="'Video url'" v-model="product.youtube_video" @update:model-value="(i)=>product.youtube_video = i" />
      <SelectDate v-model="product.release_date" @update:model-value="(date) => {product.release_date = date}" />
      <SelectCategory v-model="product.categories" @selected-category="(cats) => { updateCategory(cats)}" />
      <SelectPublisher v-model="product.publisher " @selected-publisher="(p) => { updatePublisher(p)}" />
      <UiText v-model="product.about" @update:model-value="(i)=>product.about = i" />
    <p class="text-red-500 font-semibold text-center ">
      {{ warning }}
    </p>

    <div class="flex justify-end mt-3">
      <UiButton :name="'Edit'" :color="'orange'" @action="checkInfo" />
    </div>
    </section>
  </div>
</template>


<script setup>
import { useAdminStore } from '~/store/admin'
const route = useRoute()
const admin = useAdminStore()
const {$api} = useNuxtApp()
const warning = ref("")
const randomNumber = ref(0)
const gallery = ref([])
const galleryPreview = ref([])
const disk = ref(null)
const poster = ref(null)
const oldImages = ref([])
const product = ref({
  name: '' ,
  price: 0,
  image_url: [] ,
  categories : [] ,
  poster : '',
  about : '',
  release_date : '',
  youtube_video : '',
  publisher : 0

})
const galleryImages = computed(() => {return })

const setDisk = async (file) => {
  disk.value = file
}

const setPoster = async (file) => {
  poster.value = file
}

const setImages = async (files) => {
  console.log(files)
  gallery.value = []
  if(files.files)gallery.value = files.files.map((i) => {return i})
  galleryPreview.value = files.preview.map((i) => {return i})

}

const checkInfo = async () => {
  if (
    !product.value.name ||
    !product.value.price ||
    !product.value.categories.length ||
    !product.value.about ||
    !product.value.release_date ||
    !product.value.youtube_video ||
    !product.value.publisher
  ){
    warning.value = 'Maglumatlar doly dal!'
    return
  }

  if(gallery.value.length > 0 && gallery.value.length == 4){
    oldImages.value = product.value.image_url.map( (img) => {return img})
    product.value.image_url = gallery.value.map( (img) => {return randomNumber.value + '-' + img.name})
  }
  if( galleryPreview.value.length != 4 || gallery.value.length > 0 && gallery.value.length != 4){
    warning.value = 'Gallery 4 sany bolmaly !'
    return
  }

  if(disk.value){
    oldImages.value.push(product.value.poster)
    product.value.poster = randomNumber.value + '-' + disk.value.name  
  }
  
  if(poster.value){
    oldImages.value.push(product.value.second_poster)
    product.value.second_poster = randomNumber.value + '-' + poster.value.name
  }
  
  
  const imageResult = await imageUpload()
  const result = await admin.updateProduct(
    product.value.name,
    product.value.price,
    product.value.stock,
    product.value.categories,
    product.value.image_url,
    product.value.poster,
    product.value.second_poster,
    product.value.about,
    product.value.release_date,
    product.value.youtube_video,
    product.value.publisher,
    product.value.id
  )
  
  navigateTo('/admin/products')

}


const imageUpload = async () => {
  const formData = new FormData()
  if(disk.value) gallery.value.push(disk.value)
  if(poster.value) gallery.value.push(poster.value)
  if(gallery.value.length > 0){    
    gallery.value.forEach((image) => {
      const newName = randomNumber.value + '-' + image.name
      const renamedFile = new File([image], newName , { type: image.type })
      formData.append('images', renamedFile)
    })
    formData.append('oldImages',JSON.stringify(oldImages.value))
  }
  
  try {
    
    const result = await $api.put('/upload', formData)
    admin.image_dirname = result.data.files

  } catch (error) {
    console.log(error)
  }

  }




const getProduct = async (id) => {
  const result = await $api.get(`/products/edit/${id}`)
  return result.data[0]
}

onMounted(async () => {
  product.value = await getProduct(route.params.id)
  randomNumber.value = product.value.poster.split('-')[0]
})

</script>


<style scoped>






</style>
