<template>
  <transition name="idChange">
    <div :key="route.params.id" class="h-full p-1 relative">
      <div class="absolute rounded-2xl bg-gradient-to-br from-white to-90% to-black opacity-40 h-full w-full -z-10 blur-xs"></div>

      <div class=" fon-linear overflow-y-scroll h-full w-full rounded-2xl text-white grid grid-cols-1">
        <header-user  class=" w-full"/>
        <ui-go-back/>
        <div class=" grid-areas-responsiv py-10 md:px-5 xl:px-10 2xl:px-20">
            <section class="[grid-area:detail] bg-[#131D29] overflow-hidden  rounded-sm  h-60  md:h-100 lg:h-full">
              <swiper-detail :product="product.image_url" />
            </section>
            <section class="[grid-area:info] text-base lg:w-80 h-full space-y-3 flex flex-col mx-auto bg-[#131D29]">
              <img :src="'http://localhost:4000/uploads/' + product.second_poster" class=" w-full">
              <div class=" p-4 flex-1 flex flex-col gap-5">
                <p class=" text-wrap truncate text-sm flex-1">
                  {{ product.about }}
                </p>
                <ul class=" w-full h-10 flex gap-2 text-sm overflow-x-scroll">
                  <ui-button :color="'blue'" v-for="value in product.categories"  :name="value.name" @action="navigateTo(`/user/category/${value.id}`)" />
                </ul>
                <p>Release Date : {{product.release_date}} </p>
                <p>Publisher : {{ product.publisher?.[0]?.name }}</p>
                <ul class="grid grid-cols-2 xl:grid-cols-1 gap-5 text-xs text-nowrap items-center">
                  <ui-button :color="'red'"  :name="user.checkFavorites(product.id) ? 'Remove from Favourite' : 'Add to Favorite'" @action="user.checkToken,user.toggleFavourite(product.id)" />  
                  <ui-button :color="'blue'" :name="user.checkCards(product.id) ? 'Remove from Cart' : 'Add to Cart'" @action="user.checkToken,user.toggleCart(product.id)"/>
                </ul>
              </div>
            </section>
          </div>
          
          <section class=" max-h-150 lg:p-10 bg-[#091222] mb-5">
            <div class=" w-full  flex justify-center">
              <div class="relative w-full max-w-4xl aspect-video">
                <iframe
                  v-if="product.youtube_video"
                  :src="`https://www.youtube.com/embed/${product.youtube_video}`"
                  class="w-full h-full rounded-lg"
                  frameborder="0"
                  allowfullscreen
                ></iframe>
              </div>
            </div>  
          </section> 


          <section class=" p-5 rounded-xl bg-gradient-to-br from-[#131D29] to-[#0E1622] font-[Inter]" >
            <div class="flex items-center justify-between mb-4">
              <p class="text-gray-300 text-xl font-semibold tracking-wide"> More from <span class="text-white"> {{ product.publisher?.[0]?.name }} </span> </p>
              <button class="px-4 py-2 text-sm font-medium rounded-lg text-cyan-400 border border-cyan-400/40 hover:bg-cyan-400/10 hover:border-cyan-400 transition-all duration-300" @click="navigateTo(`/user/publisher/${product.publisher?.[0]?.id}`)" > See all </button> 
            </div>
              <swiper-more :item="publishers" class="h-50" />
            </section>

          <section class=" mb-5 p-5 rounded-xl bg-gradient-to-br mt-5 from-[#131D29] to-[#0E1622] font-[Inter]" >
            <div class="flex items-center justify-between mb-4">
              <p class="text-gray-300 text-xl font-semibold tracking-wide">
                Related games
              </p>
              <button class="px-4 py-2 text-sm font-medium rounded-lg text-cyan-400 border border-cyan-400/40 hover:bg-cyan-400/10 hover:border-cyan-400 transition-all duration-300" @click="navigateTo(`/user/category/${product.categories[0].id}`)" > See all </button>
            </div>
            <swiper-more :item="related" class="h-50" />
          </section>

      </div>
    </div>
  </transition>
</template>

<script setup>
import { useUserStore } from '~/store/user';

definePageMeta({ 
  layout: 'user' 
 })
const router = useRouter()
const route = useRoute()
const user = useUserStore()
const publishers = ref([])
const related = ref([])
const product = ref({})
onMounted(async () => {
  product.value = await user.getProduct(route.params.id)
  const publisher_id =  product.value.publisher[0].id
  const category_id = product.value.categories[0].id
  publishers.value = await user.getPublisherProducts(publisher_id,product.value.id)
  related.value = await user.getRelatedProducts(category_id,product.value.id)
})
</script>


<style scoped>
.grid-areas-responsiv {
  display: grid;
  grid-template-columns: 1;  
  row-gap: 20px;
  grid-template-areas:
    "info"
    "detail";
}


@media (min-width: 1024px) {
  .grid-areas-responsiv {
    grid-template-columns: 1fr auto; 
    grid-template-areas:
      "detail info";
  }
}



</style>


