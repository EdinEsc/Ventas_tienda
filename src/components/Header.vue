<template>
  <header class="header">
    <nav class="nav">
      <!-- Logo -->
      <div class="logo">
        <img :src="logo" alt="Logo" />
      </div>

      <!-- Botón hamburguesa -->
      <div class="hamburger" @click="toggleMenu" v-if="!menuActive">
        <span></span>
        <span></span>
        <span></span>
      </div>

      <!-- Botón cerrar -->
      <div class="close-btn" v-if="menuActive" @click="toggleMenu">✕</div>

      <!-- Menú -->
      <ul :class="['menu', { 'menu-active': menuActive }]">
        <li>
          <router-link 
            to="/" 
            exact 
            active-class="active-link"
            class="nav-link"
          >
            <i class="fas fa-home"></i> Inicio
          </router-link>
        </li>
        <li>
          <router-link 
            to="/mujer" 
            @click="toggleMenu" 
            active-class="active-link"
            class="nav-link"
          >
            <i class="fas fa-female"></i> Mujer
          </router-link>
        </li>
        <li>
          <router-link 
            to="/hombre" 
            @click="toggleMenu" 
            active-class="active-link"
            class="nav-link"
          >
            <i class="fas fa-male"></i> Hombre
          </router-link>
        </li>
        <li>
          <router-link 
            to="/infantil" 
            @click="toggleMenu" 
            active-class="active-link"
            class="nav-link"
          >
            <i class="fas fa-child"></i> Infantil
          </router-link>
        </li>
        <li>
          <router-link 
            to="/ayuda" 
            @click="toggleMenu" 
            active-class="active-link"
            class="nav-link"
          >
            <i class="fas fa-info-circle"></i> Ayuda
          </router-link>
        </li>
      </ul>

      <!-- Barra de búsqueda MEJORADA con búsqueda inteligente -->
      <div class="search-bar">
        <input
          type="text"
          v-model="searchQuery"
          placeholder="Buscar productos o categorías (mujer, hombre, infantil)..."
          @keyup.enter="buscarProducto"
          @input="suggestProducts"
          class="search-input"
        />
        <button @click="buscarProducto" class="search-button">
          <i class="fas fa-search"></i>
        </button>
        
        <!-- Sugerencias MEJORADAS -->
        <div v-if="showSuggestions" class="search-suggestions">
          <!-- Sugerencia de categorías si aplica -->
          <div 
            v-if="sugerenciaCategoria"
            class="suggestion-category"
            @click="redirigirACategoria(sugerenciaCategoria.query)"
          >
            <i class="fas fa-tags"></i>
            Ir a {{ sugerenciaCategoria.nombre }}
          </div>
          
          <!-- Sugerencias de productos -->
          <div 
            v-for="suggestion in searchSuggestions" 
            :key="suggestion.id"
            class="suggestion-item"
            @click="selectSuggestion(suggestion)"
          >
            <i class="fas fa-search"></i>
            {{ suggestion.nombre }}
          </div>
        </div>
      </div>

      <!-- Icono del carrito -->
      <div class="cart-icon" @click="toggleCart">
        <i class="fas fa-shopping-cart"></i>
        <span v-if="cartCount > 0" class="cart-count">{{ cartCount }}</span>
      </div>
    </nav>

    <!-- 🔹 PANEL LATERAL DEL CARRITO MEJORADO - MÁS ANCHO (550px ahora) -->
    <div class="cart-panel" :class="{ 'cart-panel-active': cartActive }">
      <div class="cart-header">
        <h3>🛒 Mi Carrito</h3>
        <button class="close-panel" @click="toggleCart">✕</button>
      </div>

      <div class="cart-items">
        <div v-if="cartItems.length === 0" class="empty-cart">
          <p>Tu carrito está vacío</p>
        </div>
        <div v-else>
          <div v-for="(item, index) in cartItems" :key="item.id" class="cart-item">
            <img 
              :src="getItemImage(item)" 
              :alt="item.nombre" 
              @error="handleImageError" 
              class="cart-item-image"
            />
            <div class="item-info">
              <h4>{{ item.nombre }}</h4>
              <p class="price">{{ item.precio }}</p>
              <span class="size">Talla: {{ item.talla }}</span>
              <div class="quantity-controls">
                <button @click="updateQuantity(item.id, item.cantidad - 1)">-</button>
                <span class="quantity">{{ item.cantidad }}</span>
                <button @click="updateQuantity(item.id, item.cantidad + 1)">+</button>
              </div>
            </div>
            <button class="remove-btn" @click="removeFromCart(item.id)" title="Eliminar">
              <i class="fas fa-trash"></i>
            </button>
          </div>
        </div>
      </div>

      <div class="cart-footer">
        <div class="cart-total">
          <p><strong>Total: S/ {{ totalCarrito.toFixed(2) }}</strong></p>
        </div>
        <div class="cart-buttons">
          <!-- 🔹 BOTÓN DESHABILITADO SI NO HAY ITEMS EN EL CARRITO -->
          <button 
            class="btn-cart btn-checkout" 
            @click="finalizarPago"
            :disabled="cartItems.length === 0"
            :class="{ 'btn-disabled': cartItems.length === 0 }"
          >
            {{ cartItems.length === 0 ? 'Carrito Vacío' : 'Finalizar Pago' }}
          </button>
        </div>
      </div>
    </div>

    <!-- Fondo oscuro detrás del panel -->
    <div v-if="cartActive" class="overlay" @click="toggleCart"></div>
  </header>
</template>

<script>
import logo from "../assets/header/logoro.png";
import { cartStore } from "../store/cart";

export default {
  name: "Header",
  data() {
    return {
      logo,
      menuActive: false,
      searchQuery: "",
      cartActive: false,
      showSuggestions: false,
      searchSuggestions: [],
      sugerenciaCategoria: null,
      allProducts: [] // Aquí cargaríamos todos los productos disponibles
    };
  },
  computed: {
    cartCount() {
      return cartStore.totalItems;
    },
    cartItems() {
      return cartStore.items;
    },
    totalCarrito() {
      return cartStore.totalPrice;
    },
  },
  mounted() {
    // Cargar productos para las sugerencias de búsqueda
    this.loadProducts();
    
    // Cerrar sugerencias al hacer clic fuera
    document.addEventListener('click', this.handleClickOutside);
  },
  beforeUnmount() {
    document.removeEventListener('click', this.handleClickOutside);
  },
  methods: {
    toggleMenu() {
      this.menuActive = !this.menuActive;
    },
    
    // 🔹 BÚSQUEDA INTELIGENTE MEJORADA
    async buscarProducto() {
      if (this.searchQuery.trim() !== "") {
        const query = this.searchQuery.trim().toLowerCase();
        console.log("Buscando:", query);
        
        // Cerrar sugerencias
        this.showSuggestions = false;
        
        // Detectar tipo de búsqueda
        const resultado = this.analizarBusqueda(query);
        
        if (resultado.tipo === 'categoria') {
          // Redirigir a categoría
          this.$router.push(`/${resultado.destino}`);
          this.mostrarMensajeCategoria(resultado.destino);
        } else if (resultado.tipo === 'producto') {
          // Búsqueda específica de producto
          this.$router.push({ 
            name: "busqueda", 
            query: { q: this.searchQuery.trim() } 
          });
        }
        
        // Limpiar búsqueda
        this.searchQuery = "";
        this.menuActive = false;
      }
    },

    // 🔹 ANÁLISIS INTELIGENTE DE BÚSQUEDA
    analizarBusqueda(query) {
      // Palabras clave para categorías
      const categorias = {
        'mujer': {
          palabras: ['mujer', 'mujeres', 'femenino', 'femenina', 'dama', 'damas', 'señora', 'mujer'],
          productos: ['vestido', 'falda', 'blusa', 'tacones', 'bolso', 'maquillaje']
        },
        'hombre': {
          palabras: ['hombre', 'hombres', 'masculino', 'masculina', 'caballero', 'caballeros', 'señor', 'hombre'],
          productos: ['camisa', 'pantalon', 'zapato', 'corbata', 'jeans', 'sudadera']
        },
        'infantil': {
          palabras: ['infantil', 'niño', 'niña', 'niños', 'niñas', 'bebe', 'bebé', 'baby', 'kids', 'child', 'chicos', 'chicas'],
          productos: ['juguete', 'pañal', 'biberon', 'ropa bebe', 'uniforme escolar']
        }
      };
      
      // Verificar si es búsqueda de categoría pura
      for (const [categoria, data] of Object.entries(categorias)) {
        if (data.palabras.some(palabra => 
          query === palabra || 
          query === `${palabra}s` ||
          `ver ${palabra}` === query
        )) {
          return { tipo: 'categoria', destino: categoria };
        }
      }
      
      // Verificar si contiene palabras de categoría
      for (const [categoria, data] of Object.entries(categorias)) {
        if (data.palabras.some(palabra => query.includes(palabra))) {
          return { tipo: 'categoria', destino: categoria };
        }
      }
      
      // Si no coincide con categorías, es búsqueda de producto
      return { tipo: 'producto', destino: null };
    },

    // 🔹 MENSAJE INFORMATIVO (opcional)
    mostrarMensajeCategoria(categoria) {
      const mensajes = {
        'mujer': 'Mostrando productos para mujer',
        'hombre': 'Mostrando productos para hombre', 
        'infantil': 'Mostrando productos infantiles'
      };
      
      console.log(mensajes[categoria]);
      // Puedes implementar un sistema de notificaciones aquí
    },
    
    // 🔹 SUGERENCIAS MEJORADAS CON CATEGORÍAS
    suggestProducts() {
      if (this.searchQuery.trim().length > 1) {
        const query = this.searchQuery.toLowerCase().trim();
        
        // Buscar productos
        this.searchSuggestions = this.allProducts.filter(product => 
          product.nombre.toLowerCase().includes(query) ||
          (product.categoria && product.categoria.toLowerCase().includes(query))
        ).slice(0, 4);
        
        // Verificar si hay sugerencia de categoría
        this.sugerenciaCategoria = this.obtenerSugerenciaCategoria(query);
        
        this.showSuggestions = this.searchSuggestions.length > 0 || this.sugerenciaCategoria;
      } else {
        this.showSuggestions = false;
        this.searchSuggestions = [];
        this.sugerenciaCategoria = null;
      }
    },

    // 🔹 OBTENER SUGERENCIA DE CATEGORÍA
    obtenerSugerenciaCategoria(query) {
      const categoriasSugerencia = [
        { 
          nombre: 'Sección Mujer', 
          query: 'mujer',
          palabras: ['mujer', 'mujeres', 'femenino', 'dama']
        },
        { 
          nombre: 'Sección Hombre', 
          query: 'hombre',
          palabras: ['hombre', 'hombres', 'masculino', 'caballero'] 
        },
        { 
          nombre: 'Sección Infantil', 
          query: 'infantil',
          palabras: ['infantil', 'niño', 'niña', 'bebe', 'kids'] 
        }
      ];
      
      return categoriasSugerencia.find(cat => 
        cat.palabras.some(palabra => query.includes(palabra))
      );
    },

    // 🔹 REDIRIGIR A CATEGORÍA DESDE SUGERENCIA
    redirigirACategoria(categoria) {
      this.searchQuery = "";
      this.showSuggestions = false;
      this.menuActive = false;
      this.$router.push(`/${categoria}`);
    },
    
    // 🔹 SELECCIONAR SUGERENCIA
    selectSuggestion(suggestion) {
      this.searchQuery = suggestion.nombre;
      this.showSuggestions = false;
      this.buscarProducto();
    },
    
    // 🔹 CERRAR SUGERENCIAS AL HACER CLIC FUERA
    handleClickOutside(event) {
      if (!event.target.closest('.search-bar')) {
        this.showSuggestions = false;
      }
    },
    
    // 🔹 CARGAR PRODUCTOS PARA BÚSQUEDA
    async loadProducts() {
      try {
        // Aquí deberías cargar tus productos desde tu API o store
        // Esto es un ejemplo - reemplaza con tu propia lógica
        this.allProducts = [
          { id: 1, nombre: "Jeans Mujer Azul", categoria: "mujer", descripcion: "Jeans azul para mujer" },
          { id: 2, nombre: "Polo Hombre Negro", categoria: "hombre", descripcion: "Polo negro para hombre" },
          { id: 3, nombre: "Vestido Niña Flores", categoria: "infantil", descripcion: "Vestido con flores para niña" },
          { id: 4, nombre: "Blusa Mujer Seda", categoria: "mujer", descripcion: "Blusa de seda para mujer" },
          { id: 5, nombre: "Camisa Hombre Formal", categoria: "hombre", descripcion: "Camisa formal para hombre" },
          { id: 6, nombre: "Jogger Infantil", categoria: "infantil", descripcion: "Pantalón jogger para niño" },
          // Agrega más productos según tu catálogo
        ];
      } catch (error) {
        console.error("Error cargando productos:", error);
      }
    },

    toggleCart() {
      this.cartActive = !this.cartActive;
    },
    goToCart() {
      this.cartActive = false;
      this.$router.push("/carrito");
    },
    finalizarPago() {
      // 🔹 VERIFICAR QUE HAY ITEMS ANTES DE PROCEDER
      if (this.cartItems.length === 0) {
        return; // No hacer nada si el carrito está vacío
      }
      this.cartActive = false;
      this.$router.push("/checkout");
    },
    removeFromCart(itemId) {
      cartStore.removeItem(itemId);
    },
    updateQuantity(itemId, newQuantity) {
      if (newQuantity < 1) return;
      cartStore.updateQuantity(itemId, newQuantity);
    },
    clearCart() {
      cartStore.clearCart();
    },
    
    // 🔹 MÉTODO MEJORADO PARA OBTENER IMAGEN DEL PRODUCTO
    getItemImage(item) {
      if (item.imagen && !item.imagen.includes('.mp4')) {
        return item.imagen;
      }
      
      if (item.src) {
        const videoToImageMap = {
          '/novedades/n1.mp4': '/novedades/n1.jpg',
          '/novedades/n2.mp4': '/novedades/n2.jpg',
          '/novedades/n3.mp4': '/novedades/n3.jpg',
          '/novedades/n5.mp4': '/novedades/n5.jpg',
          '/novedades/n6.mp4': '/novedades/n6.jpg',
          '/novedades/n7.mp4': '/novedades/n7.jpg',
          '/novedades/n8.mp4': '/novedades/n8.jpg',
          '/novedades/H1.mp4': '/novedades/H1.jpg',
          '/novedades/H2.mp4': '/novedades/H2.jpg',
          '/novedades/H3.mp4': '/novedades/H3.jpg',
          '/novedades/H4.mp4': '/novedades/H4.jpg',
          '/novedades/H5.mp4': '/novedades/H5.jpg',
          '/novedades/H6.mp4': '/novedades/H6.jpg',
          '/novedades/H7.mp4': '/novedades/H7.jpg',
          '/novedades/NI1.mp4': '/novedades/NI1.jpg',
          '/novedades/NI2.mp4': '/novedades/NI2.jpg',
          '/novedades/NI3.mp4': '/novedades/NI3.jpg',
          '/novedades/NI4.mp4': '/novedades/NI4.jpg',
          '/novedades/NI5.mp4': '/novedades/NI5.jpg',
          '/novedades/NI6.mp4': '/novedades/NI6.jpg',
          '/novedades/NI7.mp4': '/novedades/NI7.jpg',
        };
        
        return videoToImageMap[item.src] || this.getFallbackImage(item);
      }
      
      if (item.image) {
        return item.image;
      }
      
      return this.getFallbackImage(item);
    },
    
    getFallbackImage(item) {
      const name = item.nombre?.toLowerCase() || '';
      if (name.includes('jean') || name.includes('pantalon')) return '/placeholder-jeans.jpg';
      if (name.includes('blusa') || name.includes('top') || name.includes('camisa')) return '/placeholder-top.jpg';
      if (name.includes('casaca') || name.includes('chaqueta') || name.includes('chompa')) return '/placeholder-jacket.jpg';
      if (name.includes('polo') || name.includes('camiseta')) return '/placeholder-tshirt.jpg';
      return '/placeholder.jpg';
    },
    
    handleImageError(event) {
      console.log('Error cargando imagen:', event.target.src);
      const fallbackImage = this.getFallbackImage({ nombre: '' });
      event.target.src = fallbackImage;
      event.target.onerror = null;
    }
  },
};
</script>

<style>
/* Reset y base */
* { margin: 0; padding: 0; box-sizing: border-box; }
body { font-family: 'Segoe UI', sans-serif; padding-top: 80px; }

.header {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  background: #292E4B;
  z-index: 1000;
  box-shadow: 0 4px 10px rgba(0,0,0,0.2);
}

.nav {
  max-width: 1500px;
  margin: 0 auto;
  padding: 0.8rem 2rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.logo { display: flex; align-items: center; margin-right: 13rem; }
.logo img { height: 85px; width: auto; }

.menu {
  display: flex;
  list-style: none;
  gap: 2rem;
  align-items: center;
  font-size: 1.1rem;
}

/* 🔹 EFECTO DE SUBRAYADO MEJORADO PARA LOS ENLACES */
.nav-link {
  color: #fff;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 0.4rem;
  position: relative;
  padding: 0.5rem 0;
}

/* Efecto de subrayado al pasar el cursor */
.nav-link::after {
  content: '';
  position: absolute;
  width: 0;
  height: 2px;
  bottom: 0;
  left: 50%;
  background-color: #ffffff;
  transition: all 0.3s ease;
  transform: translateX(-50%);
}

.nav-link:hover::after,
.nav-link.active-link::after {
  width: 100%;
}

.nav-link:hover, 
.active-link { 
  color: #ffffff; 
  transform: translateY(-2px);
}

/* 🔹 BARRA DE BÚSQUEDA MEJORADA */
.search-bar {
  display: flex;
  align-items: center;
  background: rgba(255,255,255,0.1);
  border-radius: 30px;
  padding: 0.3rem 0.8rem;
  flex-grow: 1;
  max-width: 350px;
  margin-left: auto;
  position: relative;
}

.search-input {
  background: transparent;
  border: none;
  outline: none;
  color: #fff;
  width: 100%;
  font-size: 1rem;
}

.search-input::placeholder { 
  color: rgba(255,255,255,0.6); 
}

.search-button {
  background: none;
  border: none;
  color: #fff;
  cursor: pointer;
  font-size: 1.2rem;
  padding: 0.3rem;
  transition: color 0.3s ease;
}

.search-button:hover {
  color: #ffffff;
}

/* 🔹 SUGERENCIAS DE BÚSQUEDA MEJORADAS */
.search-suggestions {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background: white;
  border-radius: 8px;
  box-shadow: 0 4px 15px rgba(0,0,0,0.2);
  margin-top: 0.5rem;
  z-index: 1001;
  max-height: 250px;
  overflow-y: auto;
}

.suggestion-category {
  padding: 12px 15px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  font-weight: 600;
  border-radius: 8px;
  margin: 5px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 10px;
  transition: all 0.3s ease;
}

.suggestion-category:hover {
  background: linear-gradient(135deg, #764ba2 0%, #667eea 100%);
  transform: translateX(5px);
}

.suggestion-category i {
  font-size: 14px;
}

.suggestion-item {
  padding: 0.8rem 1rem;
  cursor: pointer;
  border-bottom: 1px solid #eee;
  color: #333;
  transition: background-color 0.2s ease;
  display: flex;
  align-items: center;
  gap: 10px;
}

.suggestion-item:hover {
  background-color: #f5f5f5;
  color: #292E4B;
}

.suggestion-item:last-child {
  border-bottom: none;
}

.suggestion-item i {
  font-size: 14px;
  color: #667eea;
}

/* 🔹 Carrito */
.cart-icon {
  position: relative;
  color: #fff;
  font-size: 1.5rem;
  margin-left: 1rem;
  cursor: pointer;
  transition: color 0.3s ease;
}

.cart-icon:hover {
  color: #ffffff;
}

.cart-count {
  position: absolute;
  top: -8px;
  right: -10px;
  background: rgba(215, 58, 58, 1);
  color: white;
  font-size: 0.7rem;
  padding: 3px 6px;
  border-radius: 50%;
}

/* 🟢 PANEL LATERAL DEL CARRITO - MÁS ANCHO (550px ahora) */
.cart-panel {
  position: fixed;
  top: 0;
  right: -550px; /* 🔹 Ajustado para coincidir con el nuevo ancho */
  width: 550px; /* 🔹 AUMENTADO de 450px a 550px */
  height: 100vh;
  background: #fff;
  color: #333;
  box-shadow: -5px 0 15px rgba(0,0,0,0.3);
  z-index: 2000;
  display: flex;
  flex-direction: column;
  transition: right 0.4s ease;
}
.cart-panel-active { right: 0; }

.cart-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #292E4B;
  color: #fff;
  padding: 1.2rem;
}
.cart-header h3 { margin: 0; font-size: 1.3rem; }
.close-panel {
  background: none;
  border: none;
  color: #fff;
  font-size: 1.5rem;
  cursor: pointer;
  padding: 0.2rem;
}

.cart-items {
  flex: 1;
  overflow-y: auto;
  padding: 1.2rem;
}
.cart-item {
  display: flex;
  gap: 1.2rem;
  margin-bottom: 1.2rem;
  border-bottom: 1px solid #ddd;
  padding-bottom: 1rem;
  align-items: flex-start;
}
.cart-item-image {
  width: 80px;
  height: 80px;
  object-fit: cover;
  border-radius: 8px;
  flex-shrink: 0;
}
.item-info {
  flex: 1;
  min-width: 0;
}
.item-info h4 { 
  margin: 0 0 0.5rem 0; 
  font-size: 1rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.item-info p { 
  margin: 0.3rem 0; 
  color: #555; 
  font-weight: 600;
  font-size: 1.1rem;
}
.item-info .size {
  color: #777;
  font-size: 0.9rem;
  display: block;
  margin: 0.3rem 0;
}

.quantity-controls {
  display: flex;
  align-items: center;
  gap: 8px;
}

.quantity-controls button {
  background: #292E4B;
  color: #fff;
  border: none;
  font-size: 1.2rem;
  font-weight: bold;
  cursor: pointer;
  width: 30px;
  height: 30px;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 0;
  border-radius: 5px;
}

.quantity-controls .quantity {
  font-weight: bold;
  min-width: 25px;
  text-align: center;
  font-size: 1.1rem;
}

.remove-btn {
  background: rgb(236, 17, 17);
  color: white;
  border: none;
  width: 35px;
  height: 35px;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  align-self: center;
}
.remove-btn:hover {
  background: #ff3742;
}

.empty-cart {
  text-align: center;
  color: #666;
  margin-top: 3rem;
  font-size: 1.1rem;
}

.cart-footer {
  padding: 1.2rem;
  border-top: 1px solid #ddd;
  background: #fafafa;
}
.cart-total {
  margin-bottom: 1.2rem;
  text-align: center;
}
.cart-total p {
  font-size: 1.3rem;
  color: #292E4B;
  margin: 0;
}

.cart-buttons {
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
}

.btn-cart {
  background:  rgb(236, 17, 17);
  color: #fff;
  border: none;
  width: 100%;
  padding: 0.9rem;
  border-radius: 8px;
  cursor: pointer;
  font-size: 1rem;
  font-weight: 600;
  transition: all 0.3s ease;
}
.btn-cart:hover { 
  background: rgb(176, 75, 61);
  transform: translateY(-2px);
}

/* Botón de Finalizar Pago con color destacado */
.btn-checkout {
  background: #292E4B !important;
  font-size: 1.1rem !important;
  padding: 1rem !important;
}
.btn-checkout:hover {
  background: #3b4685 !important;
  box-shadow: 0 4px 12px rgba(0, 200, 83, 0.3);
}

/* 🔹 ESTILO PARA BOTÓN DESHABILITADO */
.btn-disabled {
  background: #cccccc !important;
  color: #666666 !important;
  cursor: not-allowed !important;
  opacity: 0.6;
  transform: none !important;
  box-shadow: none !important;
}

.btn-disabled:hover {
  background: #cccccc !important;
  transform: none !important;
  box-shadow: none !important;
}

/* Fondo oscuro */
.overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0,0,0,0.5);
  z-index: 1500;
}

/* --- Responsive --- */
@media (max-width: 768px) {
  .cart-panel { 
    width: 85%; 
    right: -85%;
  }
  
  .nav {
    padding: 0.8rem 1rem;
  }
  
  .logo {
    margin-right: auto;
  }
  
  .logo img {
    height: 70px;
  }
  
  .search-bar {
    max-width: 200px;
  }
  
  .menu {
    gap: 1rem;
    font-size: 1rem;
  }
}

/* Estilos para el botón hamburguesa y menú móvil */
.hamburger {
  display: none;
  flex-direction: column;
  cursor: pointer;
  gap: 4px;
}

.hamburger span {
  width: 25px;
  height: 3px;
  background: white;
  transition: 0.3s;
}

.close-btn {
  display: none;
  font-size: 1.5rem;
  color: white;
  cursor: pointer;
  padding: 0.5rem;
}

@media (max-width: 1024px) {
  .menu {
    position: fixed;
    top: 0;
    right: -300px;
    width: 300px;
    height: 100vh;
    background: #292E4B;
    flex-direction: column;
    padding: 2rem;
    transition: right 0.3s ease;
    z-index: 1001;
  }
  
  .menu-active {
    right: 0;
  }
  
  .hamburger, .close-btn {
    display: flex;
  }
  
  .nav-link {
    font-size: 1.2rem;
    padding: 1rem 0;
  }
}
</style>