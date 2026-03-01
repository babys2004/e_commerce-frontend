<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

<style>

.item-enter-active,
.item-leave-active,
.page-enter-from,
.page-leave-to {
  transition: all .3s ease;
}

.idChange-enter-active,
.idChange-leave-active {
  transition: all .25s ease;
}

.idChange-enter-from {
  opacity: 0;
  transform: scale(0.9);
}

.idChange-leave-to {
  opacity: 0;
  transform: scale(1.05);
}

.item-enter-from,
.item-leave-to {
  transform: translateY(100%);
  background-color: #1D293D;
}
.page-enter-from,
.page-leave-to {
  transform: translateX(100%);
  background-color: #1D293D;
}  

@media (max-width: 1024px) {
  .page-enter-from,
  .page-leave-to,
  .item-enter-active,
  .item-leave-to{
    transform: none;
  } 
}


  


</style>
