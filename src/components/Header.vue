<template>
  <header class="header">
    <nav class="nav">
      <!-- Logo -->
      <div class="logo">
        <img :src="logo" alt="Logo" />
      </div>

      <!-- Botón hamburguesa para móvil -->
      <div class="hamburger" @click="toggleMenu">
        <span></span>
        <span></span>
        <span></span>
      </div>

      <!-- Menú -->
      <ul :class="['menu', { 'menu-active': menuActive }]">
        <li><router-link to="/">Inicio</router-link></li>
        <li>
          <router-link to="/conocenos">Conócenos</router-link>
          <ul class="submenu">
            <li><router-link to="/conocenos/nosotros">Nosotros</router-link></li>
            <li><router-link to="/conocenos/respaldo">Respaldo</router-link></li>
            <li><router-link to="/conocenos/testimonios">Testimonios</router-link></li>
          </ul>
        </li>
        <li><router-link to="/proyectos">Proyectos</router-link></li>
        <li><router-link to="/testimonios">Testimonios</router-link></li>
        <li>
          <router-link to="/sostenibilidad">Sostenibilidad</router-link>
          <ul class="submenu">
            <li><router-link to="/sostenibilidad/responsabilidad-social">Responsabilidad Social</router-link></li>
            <li><router-link to="/sostenibilidad/sostenibilidad">Sostenibilidad</router-link></li>
            <li><router-link to="/sostenibilidad/medio-ambiente">Medio Ambiente</router-link></li>
          </ul>
        </li>
        <li><router-link to="/blog">Blog</router-link></li>
        <li><router-link to="/contacto">Contacto</router-link></li>
        <li><router-link to="/mapa-lotes">Mapa de Lotes</router-link></li>
      </ul>
    </nav>
  </header>
</template>

<script>
import logo from '../assets/LOGOLOT.jpg'

export default {
  name: "Header",
  data() {
    return {
      logo,
      menuActive: false
    }
  },
  methods: {
    toggleMenu() {
      this.menuActive = !this.menuActive
    }
  }
}
</script>

<style>
/* Reset básico */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Segoe UI', sans-serif;
  padding-top: 80px; /* espacio para header fijo */
}

/* Header fijo */
.header {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  background-color: #1e293b;
  z-index: 1000;
  box-shadow: 0 4px 10px rgba(0,0,0,0.3);
}

/* Nav */
.nav {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0.8rem 2rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

/* Logo */
.logo img {
  height: 60px;
  width: auto;
}

/* Menú principal */
.menu {
  display: flex;
  list-style: none;
  gap: 2rem;
  align-items: center;
  font-size: 1.1rem;
}

.menu li {
  position: relative;
}

.menu a {
  color: #fff;
  text-decoration: none;
  font-weight: 600;
  padding: 0.7rem 1rem;
  border-radius: 6px;
  transition: all 0.3s ease;
}

.menu a:hover {
  background-color: #facc15;
  color: #1e293b;
}

/* Submenú */
.submenu {
  display: none;
  position: absolute;
  top: 120%;
  left: 0;
  background: #334155;
  padding: 0.5rem 0;
  min-width: 200px;
  border-radius: 6px;
}

.submenu li a {
  display: block;
  padding: 0.6rem 1rem;
  font-weight: 500;
}

.menu li:hover > .submenu {
  display: block;
}

/* Botón hamburguesa */
.hamburger {
  display: none;
  flex-direction: column;
  cursor: pointer;
  gap: 5px;
}

.hamburger span {
  display: block;
  height: 3px;
  width: 25px;
  background: #fff;
  border-radius: 3px;
}

/* Responsive */
@media (max-width: 1024px) {
  .menu {
    flex-wrap: wrap;
    justify-content: center;
    gap: 1rem;
  }
}

@media (max-width: 768px) {
  .hamburger {
    display: flex;
  }

  .menu {
    flex-direction: column;
    width: 100%;
    max-height: 0;
    overflow: hidden;
    transition: max-height 0.3s ease;
    background: #1e293b;
  }

  .menu.menu-active {
    max-height: 1000px; /* suficiente para mostrar todo el menú */
  }

  .menu li {
    width: 100%;
    text-align: center;
  }

  .submenu {
    position: relative;
    top: 0;
    left: 0;
    border-radius: 0;
  }
}
</style>
