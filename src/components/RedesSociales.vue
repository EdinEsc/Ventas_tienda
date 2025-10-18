<template>
  <div class="redes-sociales">
    <!-- Botón flotante -->
    <button class="btn-toggle" :class="{ activo: menuActivo }"  @click="toggleMenu" aria-label="Abrir redes sociales">
      <i class="fas fa-share-alt"></i>
    </button>

    <!-- Menú de redes -->
    <transition-group name="fade" tag="div" class="menu-redes" v-if="menuActivo">
      <a 
        key="facebook" 
        href="https://facebook.com" 
        target="_blank" 
        rel="noopener" 
        class="icon facebook"
      >
        <i class="fab fa-facebook-f"></i>
        <span>Facebook</span>
      </a>
      <a 
        key="tiktok" 
        href="https://tiktok.com" 
        target="_blank" 
        rel="noopener" 
        class="icon tiktok"
      >
        <i class="fab fa-tiktok"></i>
        <span>TikTok</span>
      </a>
      <a 
        key="youtube" 
        href="https://youtube.com" 
        target="_blank" 
        rel="noopener" 
        class="icon youtube"
      >
        <i class="fab fa-youtube"></i>
        <span>YouTube</span>
      </a>
      <a 
        key="instagram" 
        href="https://instagram.com" 
        target="_blank" 
        rel="noopener" 
        class="icon instagram"
      >
        <i class="fab fa-instagram"></i>
        <span>Instagram</span>
      </a>
    </transition-group>
  </div>
</template>

<script>
export default {
  name: "RedesSociales",
  data() {
    return {
      menuActivo: false,
    };
  },
  methods: {
    toggleMenu() {
      this.menuActivo = !this.menuActivo;
    },
  },
};
</script>

<style scoped>
.redes-sociales {
  position: fixed;
  bottom: 120px; /* valor inicial */
  right: 23px;
  z-index: 1000;
  display: flex;
  flex-direction: column;
  align-items: center;
}

/* Botón principal */
/* Botón normal */
.btn-toggle {
  background: linear-gradient(135deg, #25d366, #128c7e);
  color: white;
  border: none;
  border-radius: 50%;
  width: 60px;
  height: 60px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  box-shadow: 0 6px 12px rgba(0,0,0,0.3);
  transition: transform 0.3s ease, bottom 0.3s ease, right 0.3s ease; /* 👈 también animamos el right */
  position: relative;
}

/* Cuando el menú está activo */
.btn-toggle.activo {
  transform: scale(1.1);
  bottom: 20px; /* sube más */
  right: -75px;  /* 👈 se corre 20px a la derecha */
}


.btn-toggle:hover {
  transform: rotate(90deg) scale(1.1);
}

/* Contenedor del menú */
.menu-redes {
  position: relative;
  width: 200px;   /* antes 150px */
  height: 200px;  /* más área para los íconos */
}

/* Estilos base para los íconos */
.menu-redes a {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 55px;
  height: 55px;
  border-radius: 50%;
  color: rgb(15, 105, 20);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  text-decoration: none;
  font-size: 20px;
  transition: all 0.4s ease;
  transform: translate(-50%, -50%);
}

/* Etiquetas */
.menu-redes a span {
  font-size: 12px;
  margin-top: 4px;
  color: rgb(20, 83, 12);
  font-weight: bold;
}

/* Colores oficiales */
/* .icon.facebook { background: #1877f2; }
.icon.tiktok { background: #000000; }
.icon.youtube { background: #ff0000; }
.icon.instagram { background: radial-gradient(circle at 30% 107%, #fdf497 0%, #fd5949 45%, #d6249f 60%, #285aeb 90%); } */

.icon.facebook { background: #fdfffe; }
.icon.tiktok { background: #fdfffe; }
.icon.youtube { background: #fdfffe; }
.icon.instagram { background:  #fdfffe; }


/* Posiciones en abanico */
.menu-redes a:nth-child(1) {
  transform: translate(-50%, -50%) rotate(-110deg) translate(120px) rotate(110deg);
}
.menu-redes a:nth-child(2) {
  transform: translate(-50%, -50%) rotate(-150deg) translate(120px) rotate(150deg);
}
.menu-redes a:nth-child(3) {
  transform: translate(-50%, -50%) rotate(-190deg) translate(120px) rotate(190deg);
}
.menu-redes a:nth-child(4) {
  transform: translate(-50%, -50%) rotate(-230deg) translate(120px) rotate(230deg);
}

/* Hover */
.menu-redes a:hover {
  transform: scale(1.2) !important;
  box-shadow: 0 6px 14px rgba(0,0,0,0.4);
}

/* Animación */
.fade-enter-active, .fade-leave-active {
  transition: all 0.4s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
  transform: translateY(15px);
}
</style>
