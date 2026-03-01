  <template>
    <div class=" flex flex-col h-full">
      <header class="sticky top-0">
        <div class=" flex items-center">
          <div class=" lg:flex-1 xl:flex-2">
            <UiButton :name="'+ New product'" :color="'blue'" @action="navigateTo('/admin/newproduct')"/>
          </div>
          <div class=" flex-1 text-right flex items-center justify-end">
            <span class=" inline-block ">Sort by</span>
            <div class="relative mx-2">
              <select class="border rounded-lg w-40 text-center py-1" v-model="sortType">
                <option v-for="value in ['name','price']" :value="value">{{ value }}</option>
              </select>
              <Iconic :params="iconParams('close','size-3','none','black')"  class=" inline-block absolute right-1 top-2.5 bg-white" @click="sortType=''" v-show="sortType"/>
            </div>
            <Iconic :params="iconParams('sort','size-4','none','black')"  class=" inline-block hover:opacity-70 active:opacity-30" @click="sort = !sort"/>
          </div>
          <div class="flex flex-1 h-10 justify-end">
            <div class="relative">
              <input type="text" class=" border h-10 border-gray-600 pl-2 pr-5 rounded-l-lg outline-none " v-model="search">
              <Iconic :params="iconParams('close','size-3','none','black')"  class=" inline-block hover:opacity-70 active:opacity-30 bg-white absolute right-1.5 bottom-3" v-show="search" @click="search=''"/>
            </div>            
            <button class=" border border-gray-500 h-full rounded-r-lg bg-gray-500 text-white cursor-pointer px-3 hover:opacity-90">
              <Iconic :params="iconParams('search','size-7','none','white')" />
            </button>
          </div>
        </div>
      <div class="flex px-4 py-2 gap-x-4 items-center border-2 mt-5 rounded-t-xl">
        <p class="basis-[80px] text-center">Image</p>
        <p class="basis-2/6">Name</p>
        <p class="basis-2/6">Category</p>
        <p class="basis-1/6">Price</p>
        <p class="basis-1/6">Stock</p>
        <p class="basis-1/6 text-center">Edit</p>
      </div>
      </header>
      <div class=" overflow-y-scroll border-x-2 h-full relative">
        <AdminCartProducts @delete-modal="(i) => { deleteModal = i.valid , product_id = i.id}" :item="value"  v-for="value in products" :key="value.product_id"/>
      </div>
      <Page @change-page="(num) => { customPage += num ,admin.getData(search,customPage,sortType,sort)}" :page="{custom:customPage , total:totalPage}" class=" sticky bottom-0 left-1/2 border-2 rounded-b-xl bg-white">
        {{ products.length ? customPage  : 0 }}
      </Page>
      <ModalDelete @delete-modal="() => {deleteModal = false}" @is-delete="(bool) => {bool ? admin.deleteProduct(product_id) : ''}" v-show="deleteModal"/>
    </div>
  </template>
  <script setup>
    import { useAdminStore } from '~/store/admin'

    definePageMeta({
      layout : 'admin',
      middleware:['auth-admin']
    })
    const admin = useAdminStore()
    const deleteModal = ref(false)
    const product_id = ref(0)


    const products = ref([])
    const totalPage = ref(0)
    const customPage = ref(1)
    const sortType = ref('')
    const sort = ref(false)
    const search = ref('')

    onMounted(async () => {
      const result = await admin.getData()
      products.value = result.products
      totalPage.value = result.totalPage
    })

    watch( () => [sortType.value,sort.value,search.value,customPage.value], async () => {
      const result = await admin.getData(search.value,customPage.value,sortType.value,sort.value)
      products.value = result.products
      totalPage.value = result.totalPage
      
    })

  </script>

