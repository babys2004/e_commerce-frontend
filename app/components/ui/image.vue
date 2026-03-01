<template>
  <NuxtImg
    :src="imageSrc"
    :alt="alt"
    class="w-full h-full object-cover transition-transform duration-500 hover:scale-110 cursor-pointer"
    loading="lazy"
    format="webp"
    sizes="sm:100vw md:50vw lg:25vw"
  />
</template>

<script setup lang="ts">
const props = defineProps({
  poster: {
    type: String,
    required: true
  },
  alt: {
    type: String,
    default: 'Product poster'
  }
})

const config = useRuntimeConfig()

const imageSrc = computed(() => {
  return `${config.public.uploadUrl}/${props.poster}`
})


</script>
