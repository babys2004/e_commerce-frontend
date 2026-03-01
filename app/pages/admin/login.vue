<template>
  <div class="fixed w-full h-full left-0 top-0 bg-gray-300 flex items-center  justify-center">
    <div class=" relative h-70 w-100 bg-white p-5 rounded-md flex flex-col gap-y-3">
      <UiInput :label="'Name'" :type="'text'" v-model="username" @update:model-value="(i) =>username = i"/>
      <div class=" relative">
        <UiInput :label="'Password'" :type="!hidePass ? 'password' : 'text'"  v-model="password" @update:model-value="(i) =>password = i"/>
        <Iconic :params=" iconParams(!hidePass ? 'eye_on' : 'eye_off','size-5','none','black')"  @click="hidePass = !hidePass" class="absolute bottom-3 right-3"/>
      </div>
        <p class=" text-red-500">{{ warning }}</p>
        <UiButton :name="'Login'" :color="'blue'" @action="login" />
      </div>
  </div>
</template> 

<script setup>
import { useAdminStore } from '~/store/admin' 
definePageMeta({
  middleware : ['auth-admin']
})
  const admin = useAdminStore()

  const username = ref('tejen')
  const password = ref('tejen@2009')
  const warning  = ref('')
  const valid = ref(true)
  const hidePass = ref(true)

  const login = async () => {
    warning.value = ''
    const result = await admin.login(username.value, password.value)
    valid.value = result.valid
    if(valid.value){ 
      admin.token = result.message
      navigateTo('/admin/products')
     }
    else{ warning.value = result.message}
    return
  }
</script>