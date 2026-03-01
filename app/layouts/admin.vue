<template>
  <div class="h-screen flex">
      <nav class="flex-col bg-neutral-800 text-white text-center text-lg h-full md:flex shrink-0 w-48 ">
        <NavbarAdmin @logout="logout" :name="admin.username" />
      </nav>

      <main class="p-6 w-full bg-neutral-100 min-h-screen">
      <div class="max-w-7xl mx-auto h-full bg-white rounded-xl shadow-md p-6 transition-all">
        <slot></slot>
      </div>
    </main>

  </div>

</template>

<script setup>
  import { useAdminStore } from '~/store/admin';
  const admin = useAdminStore()
  onMounted( async () => {
  await admin.getAdmin()
  })

  const logout = () => {
    admin.token = ''
    navigateTo('/admin/login')
  }
  

</script>
