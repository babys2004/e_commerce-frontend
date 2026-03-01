export const useUser = () => {
  const {$api} = useNuxtApp()
  const info = useState( 'user' , () => null)
  const getUser = async () => {
  try{
    const result = await $api.get('/users/user',{
      headers :
      {"Authorization" : `Bearer ${token?.value}`}
    })
    user = result.data
  }catch(error){
    console.log(error)
  }
  }
  getUser()

  return{
    info,
    getUser
  }
}

