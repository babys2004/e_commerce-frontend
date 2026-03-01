<template>
    <p class=" mt-10 ml-5 h-10 hover:underline cursor-pointer text-white" @click="router.back()">< Go back</p>
</template>

<script setup>
  const router = useRouter()
</script>