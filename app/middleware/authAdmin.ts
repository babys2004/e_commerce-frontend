export default defineNuxtRouteMiddleware((to) => {
  const token = useCookie('admin')
  if(token.value == 'undefined'){
    token.value = ''
  }
  if(token.value && to.path === '/admin/login'){
    return navigateTo('/admin/products')
    }

  if (!token.value && to.path !== '/admin/login') {
    
    return navigateTo('/admin/login')
  }

})
