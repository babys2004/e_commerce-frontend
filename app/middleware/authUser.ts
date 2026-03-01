import { useUserStore } from "~/store/user"

export default defineNuxtRouteMiddleware((to) => {
  const user = useUserStore()
  const token = useCookie('token')
  if(token.value == 'undefined'){
    token.value = ''
  }
  if (!token.value) {    
    user.showLogin = true
    return navigateTo('/user/home')
  }

})
