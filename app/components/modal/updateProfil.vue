<template>
  <div>
    <div class=" flex items-center">
      <p class="flex-1 md:text-2xl font-bold">Profile information</p>
      <div class=" flex space-x-4  mb-5">
        <UiButton v-if="!editUser" :color="'blue'" :name="'Edit'" @action="editUser = true"/>
        <UiButton v-if="editUser" :color="'green'" :name="'Save'" @action="editUser = false,update()"/>
        <UiButton v-if="editUser" :color="'red'" :name="'Cancel'" @action="editUser = false"/>          
      </div>
    </div>
    <p class=" text-slate-400 text-sm my-3 md:mb-2">Name</p>      
    <input :class="editUser ? '' : 'opacity-60 pointer-events-none'" v-model="profil.name" class="input border-nonew-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white disabled:opacity-30 focus:outline-none focus:border-cyan-500" placeholder="Username" />
    <p class=" text-slate-400 text-sm my-3 md:mb-2">Phone</p>      
    <input :class="editUser ? '' : 'opacity-60 pointer-events-none'" v-model="profil.tel_phone" class="input border-nonew-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white disabled:opacity-50 focus:outline-none focus:border-cyan-500" placeholder="Email" />
  </div>  
</template>


<script setup>
import { useUserStore } from '~/store/user'

const emit = defineEmits(['success','close'])
const user = useUserStore()
const editUser = ref(false)
const warning = ref('')
const valid = ref(true)

const update = async () => {
  warning.value = ''
  if(!profil.value.name || !profil.value.tel_phone) return warning.value = 'Maglumatlar doly dal!'
  const result = await user.updateUser(profil.value.name, profil.value.tel_phone)
  valid.value = result.valid
  if(valid.value){ 
    user.token = result.message
    await user.getUser()
    warning.value = ''
  }
  else{ warning.value = result.message}
  return
}

      
  const profil = ref({})
  
  
  onMounted( async () => {
    profil.value = await user.getUser()
  })
      
</script>
