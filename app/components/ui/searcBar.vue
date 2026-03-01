<template>
  <div class="relative w-full mx-auto">

    <div
      class="relative flex items-center gap-3 px-5 py-3 rounded-2xl
             bg-white/10 backdrop-blur-xl
             border border-white/20
             shadow-lg shadow-black/30"
    >
      <Iconic :params="iconParams('search','size-5','none','white')" @click="navigateTo(`/user/search?search=${search}`)"/>

      <input
        v-model="search"
        type="text"
        placeholder="Search..."
        class="w-full bg-transparent outline-none text-white placeholder-white/50"
      />

      <button
        v-if="results.length"
        @click="clear"
        class="text-white/60 hover:text-white transition duration-200 rounded-full hover:border"
      >
        <Iconic :params="iconParams('close','size-4','none','white')" />
      </button>
    </div>

    <Transition name="dropdown">
      <div
        v-if="results.length > 0"
        ref="dropdown"
        class="absolute z-50 mt-2 p-2 w-full rounded-2xl
               bg-[#0b1020]/90 backdrop-blur-xl
               border border-white/10
               shadow-xl overflow-hidden"
      >

        <div v-if="user.loading" class="p-4 space-y-3">
          <div
            v-for="i in results"
            :key="i"
            class="h-10 rounded-lg bg-white/10 animate-pulse"
          ></div>
        </div>
        
        <div v-else class="overflow-y-scroll">
          <div
          v-for="item in results"
          :key="item.id"
          @click="navigateTo(`/user/item/${item.id}`);clear()"
          class="px-5 py-3 h-full rounded-2xl cursor-pointer
          text-white/80 hover:text-white
          hover:bg-white/10 transition"
          >
          <p class=" text-xs text-nowrap md:text-base truncate">{{ item.name }}</p>
        </div>
        <div v-if="results.length > 8" class=" flex justify-center">
          <button class=" px-4 py-2 text-sm font-medium rounded-lg text-cyan-400 border border-cyan-400/40 hover:bg-cyan-400/10 hover:border-cyan-400 transition-all duration-300" @click="navigateTo(`/user/search?search=${search}`)" > See all </button> 
        </div>
          <div
            v-if="!results.length "
            class="text-center text-white/40 py-4"
          >
            No results
          </div>
        </div>

      </div>
    </Transition>

  </div>
</template>


<script setup>

import { useUserStore } from '~/store/user'
const  user = useUserStore()

const results = ref([])
const search = ref('')

  
  const clear = () => {
    search.value = ''
    results.value = []
  }


watch([search], async () => {

  if(search.value != ''){
    const searchResults = await user.getSearchResults(search.value,1)
    results.value = searchResults.result
  }
  if(search.value == ''){
    results.value = []
  }
})


</script>


<style>
  .dropdown-enter-active,
.dropdown-leave-active {
  transition: opacity 0.15s ease, transform 0.15s ease;
}

.dropdown-enter-from {
  opacity: 0;
  transform: translateY(-4px);
}

.dropdown-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}

</style>