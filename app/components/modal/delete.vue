<template>
    <div class="fixed w-full h-full left-0 top-0 bg-black/70 flex items-center  justify-center" @click.self="$emit('deleteModal')">
      <div class=" relative h-40 w-100 border bg-white p-5 rounded-md transition-all duration-200 animate-scale-in">
        <p class=" text-lg">Are you really delete this item ?</p>
        <div class=" absolute bottom-5 right-5 space-x-3">
          <button class=" bg-green-600 px-2 py-1 rounded-sm" @click="$emit('deleteModal'),$emit('isDelete',true)">
            <Iconic :params="iconParams('check','size-5','white')"/>
          </button>
          <button class=" bg-red-600 px-2 py-1 rounded-sm" @click="$emit('deleteModal'),$emit('isDelete',false)">
            <Iconic :params="iconParams('close','size-5','white')"/>
          </button>
        </div>
      </div>
    </div>
</template>

<script setup>
import { useAdminStore } from '~/store/admin';

  const emit = defineEmits(["deleteModal",'isDelete']) 
  const admin = useAdminStore()
</script>