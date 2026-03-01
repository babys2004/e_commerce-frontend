<template>
  <div class=" p-10 flex gap-10 w-full">
    <UiGoBack/>
    <section class=" grid gap-10 items-center">  
      <UploadImage  :label="'Disk'" @select="(file) => setDisk(file)" />
      <UploadImage  :label="'Poster'" @select="(file) => setPoster(file)" />
      <UploadGallery v-model="newProduct.image_url" @select="(files) => setImages(files)"/>
    </section>
    <section  class="flex flex-col gap-3 border bg-white w-full rounded-2xl shadow-xl p-6">
      <UiInput :label="'Name'"  v-model="newProduct.name" @update:model-value="(i) =>newProduct.name = i"/>
      <UiInput :label="'Price'" :type="'number'"  v-model="newProduct.price" @update:model-value="(i) =>newProduct.price = i"/>
      <UiInput :label="'Stock'" :type="'number'"  v-model="newProduct.stock" @update:model-value="(i) =>newProduct.stock = i"/>
      <UiInput :label="'Video url'" v-model="newProduct.youtube_video" @update:model-value="(i)=>newProduct.youtube_video = i" />
      <SelectDate @update:model-value="(date) => {newProduct.release_date = date}" />
      <SelectCategory @selected-category="(cats) => { newProduct.category = cats}" v-model="newProduct.category" />
      <SelectPublisher @selected-publisher="(p) => { newProduct.publisher = p}" v-model="newProduct.publisher" />
      <UiText v-model="newProduct.about" @update:model-value="(i)=>newProduct.about = i" />
      <p class="text-red-500 font-semibold text-center">
        {{ warning }}
      </p>

      <div class="flex justify-end mt-3">
        <UiButton :name="'Add'" :color="'green'" @action="checkInfo" />
      </div>
    </section>
  </div>
</template>


<script setup>
import { useAdminStore } from '~/store/admin'
const admin = useAdminStore()
const {$api} = useNuxtApp()
const warning = ref("")

const disk = ref(null)
const poster = ref(null)
const gallery = ref([])
const newProduct = ref({
  name: '' ,
  price: null,
  stock:null,
  image_url: [] ,
  category : [] ,
  poster : '',
  second_poster:'',
  about : '',
  release_date : '',
  youtube_video : '' ,
  publisher : 0
})
const randomNumber = Math.round(Math.random() * 10000000)

const checkInfo = async () => {
  if (
    !newProduct.value.name ||
    !newProduct.value.price ||
    !newProduct.value.stock ||
    !newProduct.value.category.length ||
    !newProduct.value.about ||
    !newProduct.value.release_date ||
    !newProduct.value.youtube_video ||
    !newProduct.value.publisher ||
    !poster.value ||
    !disk.value ||
    gallery.value.length < 1
  ) {
    warning.value = 'Maglumatlar doly dal!'
    return
  }
  if(gallery.value.length != 4){
    warning.value = 'Gallery 4 bolmaly'
    return
  }
  newProduct.value.poster = randomNumber + '-' + disk.value.name
  newProduct.value.second_poster = randomNumber + '-' + poster.value.name
  newProduct.value.image_url = gallery.value.map( (img) => {return randomNumber + '-' + img.name})
  const imageResult = await imageUpload()
  const result = await admin.addProduct(
    newProduct.value.name,
    newProduct.value.price,
    newProduct.value.stock,
    newProduct.value.category,
    newProduct.value.image_url,
    newProduct.value.poster,
    newProduct.value.second_poster,
    newProduct.value.about,
    newProduct.value.release_date,
    newProduct.value.youtube_video,
    newProduct.value.publisher
  )
  
  
  navigateTo('/admin/products')
}

const setDisk = async (file) => {
  disk.value = file
}

const setPoster = async (file) => {
  poster.value = file
}

const setImages = async (files) => {
  gallery.value = []
  gallery.value = files.map((i) => {return i})
}

const imageUpload = async () => {
  const uploadsImage = [disk.value,poster.value]
  gallery.value.forEach(el => { uploadsImage.push(el) });

const formData = new FormData()
uploadsImage.forEach(image => {
  const newName = randomNumber + '-' + image.name;

  const renamedFile = new File([image], newName, { type: image.type });
  formData.append('images', renamedFile);
})

  try {
    const result = await $api.post('/upload', formData);

    admin.image_dirname = result.data.files; 
  } catch (error) {
    console.log(error);
  }
};






</script>


<style scoped>

.input {
  border: 1px solid #d1d5db; 
  padding: 8px 12px;           
  border-radius: 8px;          
  outline: none;
  transition: all 0.2s ease;
}

.input:focus {
  border-color: #60a5fa;       
  box-shadow: 0 0 0 3px rgba(96, 165, 250, 0.4); 
}

::-webkit-scrollbar{
  display: none;
}


</style>
