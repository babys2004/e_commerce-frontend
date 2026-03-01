import tailwindcss from "@tailwindcss/vite";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  app: {
  head: {
    title:'Game Zone',
    link: [
      {
        rel: "preload",
        href: "/_nuxt/assets/fonts/Game_font.woff2",
        as: "font",
        type: "font/woff2",
        crossorigin: "anonymous",
      },
      { rel: 'icon', type: 'image/png', href: '/images/logo2.png' },
      { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' }
    ]
  }
  
},
runtimeConfig: {
    public: {
      uploadUrl: import.meta.env.UPLOAD_URL || 'http://localhost:4000/uploads'
    }
  },

  compatibilityDate: '2025-07-15',
  modules:['@pinia/nuxt','@nuxt/image'],
  devtools: { enabled: true },
  css:['~/assets/css/main.css'],
  vite:{
    plugins:[
      tailwindcss()
    ]
  },

  components : true
})