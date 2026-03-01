import { defineStore } from 'pinia'

export const useAdminStore = defineStore('admin', () => {

  const token = useCookie('admin')
  const { $api } = useNuxtApp()
  const username = ref('')
    

  const getData = async (search:string,customPage:number,sortType:string,order:boolean) => {
    try {
      const result = await $api.get('/products/admin',{
        params:{
          search:search || '',
          page: customPage || 1,
          sortType: sortType || '',
          order: order || false ? 'desc' : 'asc'
        }
      })
      return {products: result.data.products , totalPage : result.data.total }

    } catch (error) {
      console.log(error)
    }
  }

  const addProduct = async (name:string,price:number,stock:number,category:number[],image_url:string[],poster:string,second_poster:string,about:string,release_date:string,youtube_video:string,publisher:number) => {
    try {
      const result = await $api.post('/products', {
        name:name,
        price:price,
        stock:stock,
        category:category,
        image_url:image_url,
        poster:poster,
        second_poster:second_poster,
        about : about,
        release_date : release_date,
        youtube_video:youtube_video,
        publisher:publisher
      },{
        headers:{'Authorization' : `Bearer ${token.value}` }
      })
    } catch (error) {
      console.log(error)
    }
  }

    const updateProduct = async (name:string,price:number,stock:number,category:number[],image_url:string[],poster:string,second_poster:string,about:string,release_date:string,youtube_video:string,publisher:number,id:number) => {
    try {
      const result = await $api.patch(`/products/${id}`, {
        name:name,
        price:price,
        stock:stock,
        poster:poster,
        second_poster:second_poster,
        about : about,
        release_date : release_date,
        youtube_video:youtube_video,
        publisher:publisher,
        category:category,
        image_url:image_url,
      },{
        headers:{'Authorization' : `Bearer ${token.value}` }
      })
    } catch (error) {
      console.log(error)
    }
  }

  const deleteProduct = async (id:number) => {
    try {
      const deleteProductValue = await $api.delete(`/products/${id}`,{
        headers:{'Authorization' : `Bearer ${token.value}` }
      })
      const deleteImage = deleteProductValue.data
      const result = await $api.patch('/upload',{
          files:deleteImage
      })
    } catch (error) {
      console.log(error)
    }
  }

  const login = async (username:string,password:string) => {
    try{
      const result = await $api.post('/admins/login',{
        name:username,
        password:password
      }) 
      return result.data

    }catch(error){
      console.log(error)
    }
  }

  const getAdmin = async () => {
    try{
      const result = await $api.get('/admins/admin',{
        headers :
        {"Authorization" : `Bearer ${token?.value}`}
      })
      username.value = result.data.name
    }catch(error){
      console.log(error)
    }
  }

  const getUsers = async () => {
    try{
      const result = await $api.get('/users',{
        headers:
        {"Authorization" : `Bearer ${token.value}`}
      })
      return result.data
    }catch(error){
      console.log(error)
    }
  }

  const getAllOrder = async () => {
    try{
      const result = await $api.get('/orders/all',{headers:{'Authorization' : `Bearer ${token.value}`}})
      return result.data
    }catch(error){
      console.error(error)
    }
  }

  const getOrder = async (id:number) => {
    try{
      const result = await $api.get(`/orders/${id}`,{headers:{'Authorization' : `Bearer ${token.value}`}})
      return result.data
    }catch(error){
      console.error(error)
    }
  }

  return {
    token,  
    username,
    login,
    getAdmin,
    getData,
    addProduct,
    updateProduct,
    deleteProduct,
    getUsers,
    getAllOrder,
    getOrder
  }
})
