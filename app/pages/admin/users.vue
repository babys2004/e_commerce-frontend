<template>
  <div class=" flex flex-col h-full">
    <header class=" flex px-5 py-2 border rounded-t-2xl">
      <p class=" flex-1">Name</p>
      <p class=" flex-2">PhoneNumber</p>
    </header>
    <main class="overflow-y-scroll border rounded-b-sm h-full">
      <div v-for="value in users" :key="value" class=" flex  p-5 border-b items-center justify-between">
        <p class=" flex-1">{{ value.name }}</p>
        <p class=" flex-2"><span>+993-</span>{{ value.tel_phone }}</p>
      </div>
    </main>
  </div>
</template>


<script setup>
import { useAdminStore } from '~/store/admin'

const users = ref([])

  definePageMeta({
    layout : 'admin',
    middleware:['auth-admin']
  })
  const admin = useAdminStore()
  onMounted( async () => {
    users.value = await admin.getUsers()
  })
</script>
