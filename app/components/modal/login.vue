<template>
  <section class="mt-14 space-y-4">
    <h2 class="text-2xl font-bold text-center text-gray-800">
      Welcome Back 👋
    </h2>
    <p class="text-center text-sm text-gray-500">
      Login to continue
    </p>

    <UiInput :label="'Phone'" :type="'number'" v-model="phone" @update:model-value="(i) =>phone = i"/>

      <div class="relative">
        <UiInput :label="'Password'" :type="!hidePass ? 'password' : 'text'"  v-model="password" @update:model-value="(i) =>password = i"/>
        <Iconic :params="iconParams( !hidePass ?  'eye_on' : 'eye_off' ,'size-5','none','black')"  @click="hidePass = !hidePass" class="absolute bottom-3 right-3"/>
      </div>

    <p class="text-red-500 text-sm font-semibold">
      {{ warning }}
    </p>

    <UiButton :name="'Login'" :color="'green'" @action="login()"  />
  </section>
</template>


<script setup>
import { useUserStore } from '~/store/user'

const emit = defineEmits(['success'])
const user = useUserStore()

const phone = ref('')
const password = ref('')
const hidePass = ref(true)
const warning = ref('')
const valid = ref(true)

const login = async () => {
  warning.value = ''
  const result = await user.userLogin(phone.value, password.value)
  valid.value = result.valid
    if(valid.value){ 
      user.token = result.message
      await user.getFanGame()
      await user.getOrderCart()
      emit('success')
     }
    else{ warning.value = result.message}
    return
}

</script>
