<template>
  <section class=" overflow-hidden rounded-sm flex h-full flex-col w-full">
    <!-- MAIN SWIPER -->
    <Swiper
      :modules="[Navigation, Thumbs, Autoplay, EffectFade]"
      :thumbs="{ swiper: thumbs }"
      navigation
      effect="fade"
      :autoplay="{ delay: 2500 }"
      class="w-full h-4/5 cursor-pointer detail-swiper"
      @click.self="openModal = true"
    >
      <SwiperSlide v-for="img in images" :key="img">
        <!-- <img :src="img" class="w-full h-full object-contain lg:object-cover" /> -->
         <UiImage :poster="img" />
      </SwiperSlide>
    </Swiper>

    <!-- THUMBNAILS -->
    <div class=" py-1  h-1/5">
      <Swiper
      class="w-full h-full"
      :modules="[Thumbs]"
      slides-per-view="4"
      space-between="10"
      watch-slides-progress
      @swiper="thumbs = $event"
    >
      <SwiperSlide v-for="img in images" :key="img + '_thumb'">
        <!-- <img
          :src="img"
          class=" object-contain lg:object-cover w-full h-full rounded cursor-pointer"
        /> -->
        <UiImage :poster="img" />
      </SwiperSlide>
    </Swiper>
    </div>

    <!-- FULLSCREEN MODAL -->
    <div
      v-if="openModal"
      class="fixed inset-0 bg-black/90 z-10 flex items-center justify-center"
      @click.self="openModal = false"
    >
      <Swiper
        :modules="[Navigation, Autoplay, EffectFade]"
        navigation
        effect="fade"
        :autoplay="{ delay: 2000 }"
        class="w-full h-full"
      >
        <SwiperSlide v-for="img in images" :key="img + '_full'">
          <!-- <img :src="img" class="w-full h-full object-contain" /> -->
           <UiImage :poster="img" />
        </SwiperSlide>
      </Swiper>

      <!-- CLOSE BUTTON -->
      <button
        @click="openModal = false"
        class="absolute top-5 right-5 font-bold text-white/70 text-2xl bg-black hover:bg-black/30 rounded-full px-2 pb-0.5  z-50"
      >
        ×
      </button>
    </div>

  </section>
</template>

<script setup>
import { Swiper, SwiperSlide } from "swiper/vue";

// Swiper Styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/thumbs";
import "swiper/css/effect-fade";

// Modules
import {
  Navigation,
  Thumbs,
  Autoplay,
  EffectFade
} from "swiper/modules";

const props = defineProps({
  product: Object
});

const images = ref([]);

const openModal = ref(false);

const thumbs = ref(null);

watch(() => props.product, () => {
  if (props.product && props.product.length) {
    images.value = props.product
  }
}, { immediate: true });

</script>


<style scoped>
  
  .detail-swiper :deep(.swiper-button-next:hover),
  .detail-swiper :deep(.swiper-button-prev:hover) {
    color: #ffdc4e; 
    background-color: black;
   }

.detail-swiper :deep(.swiper-button-next),
.detail-swiper :deep(.swiper-button-prev) {
  background-image: none;
    background-color: rgba(23, 21, 21, 0.7);
    color: white;
    opacity: 0.8;
    font-size: 10px;
    height: 60px;
    width: 60px;
    padding: 10px;
    border: none;
    border-radius: 100%;
}

@media (max-width: 768px) {
  .detail-swiper :deep(.swiper-button-next),
  .detail-swiper :deep(.swiper-button-prev) {
    display: none;
  }
}

</style>