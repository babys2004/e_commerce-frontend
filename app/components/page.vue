<template>
  <div class=" flex justify-center items-center p-1">
    <div class=" flex justify-center text-2xl w-15  h-8 relative">
      <button @click="prevPage" class=" absolute active:opacity-80 hover:opacity-50 left-1" v-show="prevButton">&lt;</button>
      <slot> </slot>
      <button @click="nextPage" class=" absolute active:opacity-80 hover:opacity-50 right-1" v-show="nextButton">&gt;</button>
    </div>
  </div>
</template>

<script setup>
const emit = defineEmits(['changePage'])
const props = defineProps({page:Object})
  const nextPage = () => {
    emit('changePage',1)
  }
  const prevPage = () => {
    emit('changePage',-1)
  }

  const prevButton = computed(()=>{
    if(props.page.custom == 1 ) return false
    return true 
  })

  const nextButton = computed(()=>{
    if(props.page.total > 1 && props.page.custom != props.page.total) return true
    return false 
  })

</script>