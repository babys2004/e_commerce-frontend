import {defineStore } from "pinia";
import type { orderProduct, Product } from "./models";

export const useUserStore = defineStore('user' , () => {
  const { $api } = useNuxtApp()
  const token = useCookie('token')
  const showLogin = ref(false)
  const mobileNavbar = ref(false)
  const fanGame = ref<Array<Product>>([])
  const cart = ref<Array<orderProduct>>([])
  const fanLength = computed(() => { return fanGame.value.length})
  const cartLength = computed(() => { return cart.value.length})
  const loading = ref(false)
  const homeSwiperLoading = ref(false)
  const relatedSwiperLoading = ref(false)
  const publisherSwiperLoading = ref(false)
  
    const getPorductsCards = async (id:number) => {
    try {
      loading.value = true
      const data = await $api.get('/products/cards',{params:{category_id:id}})
        return data.data
    } catch (error) {
      console.log(error)
    }finally{
      loading.value = false
    }
  }
      const getPopularCards = async (id:number) => {
    try {
      loading.value = true
      const data = await $api.get('/products/popular',{params:{category_id:id}})
        return data.data
    } catch (error) {
      console.log(error)
    }finally{
      loading.value = false
    }
  }

  const getPorductsByCategory = async (id:number) => {
    try{
      loading.value = false
      const result = await $api.get(`/products/category/${id}`)
      return result.data
    }catch(error){
      console.log(error)
    }finally{
      loading.value = false
    }
  }

  const getPorductsByPublisher = async (id:number) => {
    try{
      loading.value = true
      const result = await $api.get(`/products/publisher/${id}`)
      return result.data
    }catch(error){
      console.log(error)
    }finally{
      loading.value = false
    }
  }

  const getSearchResults = async (search:string,page:number) => {
    try{
      loading.value = true
      const result = await $api.get('/products/search',{params:{search:search , page:page || 1}})
      return result.data
    }catch(error){
      console.log(error)
    }finally{
      loading.value = false
    }
  }

  
  const getFanGame = async (useLoading:boolean) => {
    try {
      if(useLoading) loading.value = true
      const results = await $api.get('/favourites',{headers :{'Authorization' : `Bearer ${token.value}`}})
      return fanGame.value = results.data
    } catch (error) {
      console.log(error)
    }
    finally{
      if(useLoading) loading.value = false
    }
  }

  const getOrderCart = async (useLoading:boolean) => {
    try {
      if(useLoading) loading.value = true
      const results = await $api.get('/cards',{headers :{'Authorization' : `Bearer ${token.value}`}})
      return cart.value = results.data
    } catch (error) {
      console.log(error)
    }finally{
      if(useLoading) loading.value = false
    }
  }


  const getProduct = async (id:number) => {
    try {
      loading.value = true
      const data = await $api.get(`/products/${id}`)
        return data.data[0]
      
    } catch (error) {
      console.log(error)
    }
    finally{
      loading.value = false
    }
  }

    const getPublisherProducts = async (id:number,product_id:number) => {
    try {
      publisherSwiperLoading.value = true
      const data = await $api.get(`/products/publisher`,{params:{id:id , product_id : product_id}})
        return data.data
      
    } catch (error) {
      console.log(error)
    }finally{
      publisherSwiperLoading.value = false
    }
  }

    const getRelatedProducts = async (id:number,product_id:number) => {
    try {
      relatedSwiperLoading.value = true
      const data = await $api.get(`/products/related`,{params:{id:id , product_id:product_id}})
        return data.data
      
    } catch (error) {
      console.log(error)
    }finally{
      relatedSwiperLoading.value = false
    }
  }

  const getNewProducts = async () => {
    try{
      homeSwiperLoading.value = true
      const result = await $api.get("/products/new");
      return result.data
    }catch(error){
      console.log(error)
    }finally{
      homeSwiperLoading.value = false
    }
 };

  const userRegister = async (name:string,phone:number,password:string) => {
    try{
       const result = await $api.post('/users/register',{
        name:name,
        phone:phone,
        password:password
      })

      return result.data 

    }catch(error){
      console.error(error)
    }finally{
      loading.value = false
    }
  }

  const userLogin = async (phone:number,password:string) => {
    try{
       const result = await $api.post('/users/login',{
        phone:phone,
        password:password
      }) 
        return result.data
      
    }catch(error){
      console.error(error)
    }finally{
      loading.value = false
    }
  } 

  

  const getUser = async () => {
    try{
      loading.value = true
      const result = await $api.get('/users/user',{
        headers :
        {"Authorization" : `Bearer ${token?.value}`}
      })
      return result.data
    }catch(error){
      console.log(error)
    }finally{
      loading.value = false
    }
  }

  const updateUser = async (name:string , phone:number) => {
    try{
      loading.value = true
      const result = await $api.patch('/users/user',
        {
          name:name,
          phone:phone
        },
        {
          headers :
          {"Authorization" : `Bearer ${token?.value}`}
        }
      )
      return result.data
    }catch(error){
      console.log(error)
    }finally{
      loading.value = false
    }
  }

    const updatePassword = async (password:string , oldPassword:string) => {
    try{
      loading.value = true
      const result = await $api.patch('/users/user/password',
        {
          password:password,
          oldPassword:oldPassword
        },
        {
          headers :
          {"Authorization" : `Bearer ${token?.value}`}
        }
      )
      return result.data
    }catch(error){
      console.log(error)
    }finally{
      loading.value = false
    }
  }


  const updateStock = async (id:number,stock:number) => {
    try{
      const result = await $api.patch(`/cards/${id}`,{ stock : stock },{headers : { 'Authorization' : ` Bearer ${token.value}`}})
      // await getOrderCart()
    }catch(error){
      console.error(error)
    }
  }

  const createOrder = async (address:string,payment:string,totalPrice:number) => {
    try{
      const order_id = await $api.post('/orders/order',{address:address,payment:payment,totalPrice:totalPrice},{headers : { 'Authorization' : `Bearer ${token.value}`}})
      const orderId = order_id.data
      const result = await Promise.all(
        cart.value.map(async (item) => {
          const res = await $api.post('/orders',{product_id:item.id,order_id:orderId.id,stock:item.stock},{headers : { 'Authorization' : `Bearer ${token.value}`}})
          return res.data
        })
      )
      const clearCard = await $api.delete('/cards/all',{headers : { 'Authorization' : `Bearer ${token.value}`}})
      cart.value= []
    }catch(error){
      console.error(error)
    }
  }

  const getMyOrder = async () => {
    try{
      loading.value = true
      const orders = await $api.get('/orders/myorder',{headers : { 'Authorization' : `Bearer ${token.value}`}})
      return orders.data
    }catch(error){
      console.log(error)
    }finally{
      loading.value = false
    }
  }

    const getOrderById = async (id:number) => {
    try{
      loading.value = true
      const order_items = await $api.get(`/orders/${id}`,{headers : { 'Authorization' : `Bearer ${token.value}`}})
      return order_items.data
    }catch(error){
      console.log(error)
    }finally{
      loading.value = false
    }
  }

  const toggleFavourite = async (id:number) =>{
    if(!token.value) return showLogin.value = true
    try{
      if(checkFavorites(id)){
        const result = await $api.delete(`/favourites/${id}`,{ headers : {'Authorization' : `Bearer ${token.value}`}})
      }else{
        const result = await $api.post('/favourites',{product_id : id} , {headers : { 'Authorization' : `Bearer ${token.value}`}})
      }
    }catch(error){
      console.error(error)
    }
    await getFanGame(false)
  
  }

  const toggleCart = async (id:number) =>{
    if(!token.value) return showLogin.value = true
    try{
      if(checkCards(id)){
        const result = await $api.delete(`/cards/${id}`,{ headers : {'Authorization' : `Bearer ${token.value}`}})
      }else{
        const result = await $api.post('/cards',{product_id : id} , {headers : { 'Authorization' : `Bearer ${token.value}`}})
      }
    }catch(error){
      console.error(error)
    }
    await getOrderCart(false)

  }

  const checkFavorites = (id:number) => {  return fanGame.value.some(item => item.id == id) }

  const checkCards = (id:number) => { return cart.value.some(item => item.id == id) }

  
watch(() => token.value , async () => {
  await getUser()
})


  return{
    fanGame,
    cart,
    token,
    cartLength,
    fanLength,
    showLogin,
    loading,
    mobileNavbar,
    homeSwiperLoading,
    relatedSwiperLoading,
    publisherSwiperLoading,
    toggleFavourite,
    toggleCart,
    userRegister,
    userLogin,
    updateUser,
    updatePassword,
    getFanGame,
    getOrderCart,
    getProduct,
    getPublisherProducts,
    getRelatedProducts,
    getUser,
    checkFavorites,
    checkCards,
    updateStock,
    createOrder,
    getMyOrder,
    getOrderById,
    getPorductsCards,
    getPopularCards,
    getSearchResults,
    getNewProducts,
    getPorductsByCategory,
    getPorductsByPublisher,
    
  }

})