<template>
  <div id="app">
    <Header />
    <router-view />
    <!-- redes sociales -->
    <!-- <RedesSociales/> -->
    <!-- Icono flotante de WhatsApp -->
    <WhatsappButton />
    <Footer />
  </div>
</template>

<script>
import Header from "./components/Header.vue";
import Footer from './components/Footer.vue'
// import RedesSociales from './components/RedesSociales.vue'
import WhatsappButton from './components/WhatsappButton.vue'

export default {
  components: { Header,Footer,WhatsappButton }
};
</script>
