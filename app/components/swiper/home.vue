<template>
  <UiLoading v-if="user.homeSwiperLoading" />
  <div v-else>
    <Swiper
      :modules="[Navigation, Thumbs, Autoplay, EffectFade]"
      :thumbs="{ swiper: thumbs }"
      navigation
      effect="fade"
      :autoplay="{ delay: 5000 }"
      class="w-full h-full cursor-pointer relative swiper-home"
    >
      <SwiperSlide
        v-for="value in products"
        :key="value.id"
        class="h-full w-full"
      >
        <div class=" rounded-sm h-full w-full grid xl:grid-cols-[1fr_auto]  md:px-15"
          @click="navigateTo(`/user/item/${value.id}`)"
        >

          <div class="relative h-full w-full">

            <!-- <img 
              :src="'http://localhost:4000/uploads/' + value.poster"
              class="h-full w-full object-contain  transition-opacity duration-300"
              
              :class="hover ? 'opacity-0' : 'opacity-100'"
              /> -->
              
            <UiImage :alt="value.name" :poster="value.poster" class="h-full w-full object-contain  transition-opacity duration-300" :class="hover ? 'opacity-0' : 'opacity-100'"/>
            <UiImage :alt="value.name" :poster="hover_image" class="h-full object-cover absolute inset-0 z-10 w-full transition-opacity duration-300"  :class="hover ? 'opacity-100' : 'opacity-0'"/>
            

            <!-- <img
              :src="'http://localhost:4000/uploads/' + value.hover_image"
              class="h-full object-cover absolute inset-0 z-10 w-full transition-opacity duration-300"
              :class="hover ? 'opacity-100' : 'opacity-0'"
            /> -->
            <p class=" text-right bg-slate-900 text-white w-full py-1 pr-3 -translate-y-7 xl:hidden">{{ value.price }} man</p>

          </div>


          <div class="text-white w-70 flex-col  h-full  bg-[#131D29] hidden xl:flex">

            <p class=" pt-2 pb-1 px-2 2xl:p-3 text-wrap text-base lg:text-xl">{{ value.name }}</p>

            <div class="flex-1 p-2 2xl:p-5">
              <div class="grid grid-cols-2 gap-2">
                <!-- <img
                  v-for="(img, i) in value.image_url"
                  :key="i"
                  :src="'http://localhost:4000/uploads/' + img"
                  class=" cursor-pointer opacity-60 hover:opacity-100"
                  @mouseenter="value.hover_image = img , hover = true"
                  @mouseleave="hover = false"
                /> -->
                <UiImage v-for="(img, i) in value.image_url" :alt="value.name" :poster="img" @mouseenter="hover_image = img , hover = true" @mouseleave="hover = false"/>
              </div>
            </div>

            <p class=" p-5  text-gray-300 text-xs lg:text-base">
              {{ value.price }} man
            </p>

          </div>
        </div>
      </SwiperSlide>
    </Swiper>
  </div>
</template>

<script setup>
import { useUserStore } from "~/store/user";
import { Swiper, SwiperSlide } from "swiper/vue";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/thumbs";
import "swiper/css/effect-fade";
import { Navigation, Thumbs, Autoplay, EffectFade } from "swiper/modules";

const user = useUserStore()
const products = ref([]);
const thumbs = ref(null);
const hover_image = ref('')
const hover = ref(false)




onMounted(async () => {
  products.value = await user.getNewProducts()
})
</script>

<style scoped>
  .swiper-home :deep(.swiper-button-next){
    background-image: linear-gradient(to left , #131D29 , transparent);
  }

  .swiper-home :deep(.swiper-button-prev){
    background-image: linear-gradient(to right , #1b2e43 , transparent);
  }

  .swiper-home :deep(.swiper-button-next:hover){
    color: white;
    background-image: linear-gradient(to right , #2e4562 , transparent);
  }
  .swiper-home :deep(.swiper-button-prev:hover) { 
    color: white;
    background-image: linear-gradient(to left , #2d4460 , transparent);
  }
  .swiper-home :deep(.swiper-button-next),
  .swiper-home :deep(.swiper-button-prev) {
    color: white;
    font-size: 20px;
    height: 80px;
    padding: 10px;
  }

  @media (max-width: 768px) {
  .swiper-home :deep(.swiper-button-next),
  .swiper-home :deep(.swiper-button-prev) {
    display: none;
  }
}
</style>