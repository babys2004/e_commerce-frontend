<template>
  <div>
    <p class=" text-lg lg:text-3xl font-bold lg:mb-10">Change password</p>
      
    <p class=" text-slate-400 text-sm  my-3">Old Password</p>      
    <input type="taxt" v-model="oldPassword" class="input border-nonew-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white disabled:opacity-50 focus:outline-none focus:border-cyan-500" />

    <p class=" text-slate-400 text-sm  my-3">New Password</p>      
    <input type="taxt" v-model="newPassword" class="input border-nonew-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white disabled:opacity-50 focus:outline-none focus:border-cyan-500" />

    <p class=" text-slate-400 text-sm  my-3">Confirm Password</p>      
    <input type="taxt" v-model="confirmPassword" class="input border-nonew-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white disabled:opacity-50 focus:outline-none focus:border-cyan-500" />
    
    <p :class="valid ? 'text-green-500' : 'text-red-500'" class=" fond-bold">{{ warning }}</p>
    <UiButton :color="'blue'" :name="'Update'" class=" mt-5" @action="update()"/>
  </div>  
</template>


<script setup>
import { useUserStore } from '~/store/user'

const user = useUserStore()

const oldPassword = ref('')
const newPassword = ref('')
const confirmPassword = ref('')
const warning = ref('')
const valid = ref(true)

const update = async () => {
  warning.value = ''
  if( !newPassword.value || !oldPassword.value || !confirmPassword.value) {
    valid.value = false
    return warning.value = 'Maglumatlar doly dal!'
  }
  if(newPassword.value != confirmPassword.value){
    valid.value = false
     return warning.value = 'Taze parol den dal!'
  }
  const result = await user.updatePassword(newPassword.value , oldPassword.value)
  valid.value = result.valid
  console.log(result)
  if(valid.value){
    warning.value = result.message  
    oldPassword.value = ''
    newPassword.value = ''
    confirmPassword.value = ''
  }
  else{ 
    warning.value = result.message
  }
  return
}

      
</script>
