<template>
  <div>
    <Swiper
      class="w-full swiper-more"
      :modules="[Navigation, Autoplay]"
      navigation
      loop
      :looped-slides="images.length"
      :autoplay="{ delay: 2500, disableOnInteraction: false }"
      :slides-per-view="1"
      :space-between="10"
      watch-slides-progress
      :breakpoints="{
        640: { slidesPerView: 2, spaceBetween: 15 },
        768: { slidesPerView: 3, spaceBetween: 20 },
        1024: { slidesPerView: 4, spaceBetween: 30 },
      }"
    >
      <SwiperSlide
        v-for="img in images"
        :key="img.id"
      >
        <div
          class="bg-black rounded-xl flex flex-col gap-2 h-full hover:scale-[1.03] transition-transform duration-300 overflow-hidden"
          @click="navigateTo(`/user/item/${img.id}`)"
        >
          <!-- <img
            :src="img.img"
            class="w-full h-30 object-cover rounded cursor-pointer"
          /> -->
          <UiImage :poster="img.img" />

          <div class="flex justify-end text-xl px-2 text-cyan-400 font-semibold">
            {{ img.price }} man
          </div>
        </div>
      </SwiperSlide>
    </Swiper>
  </div>
</template>


<script setup>
import { Swiper, SwiperSlide } from "swiper/vue";
import "swiper/css";
import "swiper/css/navigation";

import { Navigation, Autoplay } from "swiper/modules";
import { ref, watch } from "vue";

const props = defineProps({
  item: {
    type: Array,
    default: () => []
  }
});

const images = ref([]);

watch(
  () => props.item,
  () => {
    images.value = props.item.map(img => ({
      img: img.poster,
      price: img.price,
      id: img.id
    }));
  },
  { immediate: true }
);
</script>

<style scoped>
.swiper-more :deep(.swiper-button-next),
.swiper-more :deep(.swiper-button-prev) {
  background-color: rgba(14, 22, 34, 0.85);
  color: #22d3ee;
  width: 44px;
  height: 44px;
  border-radius: 999px;
  font-size: 12px;
  transition: all 0.3s ease;
  padding: 10px;
}

.swiper-more :deep(.swiper-button-next:hover),
.swiper-more :deep(.swiper-button-prev:hover) {
  background-color: rgba(34, 211, 238, 0.15);
  transform: scale(1.1);
}
</style>
