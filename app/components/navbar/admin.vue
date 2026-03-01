<template>
  <nav class=" flex flex-col h-full py-5">
    <div class="p-4 border-b border-neutral-600 flex justify-center items-center gap-2">
      <Iconic :params="iconParams('user', 'size-6','none','white')" />  
      {{ props.name }}
    </div>
    <div class=" flex-1 h-full">
      <AdminCartRoute :route-name="value" v-for="value in navbar"/>
    </div>
    <div class=" w-full px-5">
      <UiButton class=" w-full" :name="'Logout'" :color="'red'"  @action="emit('logout')" >
        <Iconic :params="iconParams('logout','size-6','none','white')" />
      </UiButton>
    </div>
  </nav>
</template>

<script setup>
  const emit = defineEmits(['logout'])
  
  const props = defineProps({
    name:{
      type:String,
      default:'admin'
    }
  })
  
  const navbar=  ['dashboard','products','users','orders',]


</script>