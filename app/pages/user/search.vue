<template>
  <div class=" h-full w-full p-1 relative">
    <div class=" absolute  rounded-2xl bg-gradient-to-br from-white to-80% to-black opacity-40 h-full w-full -z-10 blur-xs">
  </div>
  <UiGoBack/>
  <p class=" text-base ml-5 text-white">Result '{{ route.query.search }}'</p>
    <div class=" h-full rounded-2xl mt-1 ml-1  p-5 overflow-y-scroll  grid grid-cols-1 fon-linear ">
      <UiLoading v-if="user.loading"/>
      <UiCartList v-else :list="products" />
      <Page :page="{custom:customPage , total:total}" @change-page=" (i) => {customPage += i , getResult()}">
        <p>{{ customPage }}</p>
      </Page>
    </div>
  </div>
</template>

<script setup>
import { useUserStore } from '~/store/user'


  definePageMeta({
    layout:'user',
  })
  const user = useUserStore()
  const route = useRoute()

  const customPage = ref(1)
  const products = ref([])
  const total = ref(0)

  const getResult = async () => {
    const search = route.query.search
    const result = await user.getSearchResults(search , customPage.value)
    products.value = result.result
    total.value = result.total
    return
  }

  onMounted( async () => {
    await getResult()
  })
</script>

