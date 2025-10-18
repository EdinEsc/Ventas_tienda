<template>
  <!-- ------------------- SECCIÓN HOMBRE --------------------- -->
  <section class="hombre-section">
    <img src="/hombre/hombre.webp" alt="Hombre" class="imagen-hombre" />
    <h1 class="titulo-hombre">HOMBRE</h1>
  </section>

  <!-- FILTRO -->
  <section class="filtro-section">
    <div class="filtro-container">
      <h2>Filtrar productos:</h2>

      <div class="filtro-item">
        <label>Marca:</label>
        <select v-model="filtro.marca">
          <option value="">Todas</option>
          <option value="Hawk">Hawk</option>
          <option value="Topitp">Topitp hombre</option>
        </select>
      </div>

      <div class="filtro-item">
        <label>Talla:</label>
        <select v-model="filtro.talla">
          <option value="">Todas</option>
          <option value="S">S</option>
          <option value="M">M</option>
          <option value="L">L</option>
          <option value="XL">XL</option>
        </select>
      </div>
    </div>
  </section>

  <!-- PRODUCTOS -->
  <section class="productos-section">
    <div class="productos-grid">
      <div
        class="producto-card"
        v-for="(producto, index) in productosVisibles"
        :key="index"
        @mouseenter="producto.isHovered = true"
        @mouseleave="producto.isHovered = false"
        :class="{ 
          'expandido': producto.expandido,
          'hovered': producto.isHovered 
        }"
      >
        <img :src="producto.imagen" :alt="producto.nombre" />
        
        <!-- Información básica - siempre visible -->
        <div class="info-basica">
          <h3>{{ producto.nombre }}</h3>
          <p class="marca">{{ producto.marca }}</p>
          <p class="precio">S/ {{ producto.precio }}</p>
        </div>

        <!-- Información adicional - solo en hover o expandido -->
        <div class="info-adicional" :class="{ 'mostrar': producto.expandido || producto.isHovered }">
          <div class="tallas">
            <span
              v-for="t in producto.tallas"
              :key="t"
              class="talla"
              :class="{ activa: producto.tallaSeleccionada === t }"
              @click="seleccionarTalla(producto, t)"
            >
              {{ t }}
            </span>
          </div>

          <button class="btn-agregar" @click="agregarAlCarrito(producto)">
            Añadir al carrito
          </button>
        </div>
      </div>
    </div>

    <!-- Botón Ver Más -->
    <div class="ver-mas-container" v-if="mostrarBotonVerMas">
      <button class="btn-ver-mas" @click="cargarMasProductos">
        Ver más productos
      </button>
    </div>
  </section>
</template>

<script>
import { cartStore } from "../store/cart";

export default {
  data() {
    return {
      filtro: {
        marca: "",
        talla: "",
      },
      productosVisibles: [], // Productos que se muestran actualmente
      productosPorCarga: 6, // 2 filas de 3 productos = 6 productos
      productos: [
        // 🔹 Hawk
        { 
          nombre: "Hawk HA1", 
          marca: "Hawk", 
          precio: 129.9, 
          tallas: ["S", "M", "L"], 
          imagen: "/hombre/hawk/HA1.webp",
          expandido: false,
          isHovered: false,
          tallaSeleccionada: null
        },
        { 
          nombre: "Hawk HA2", 
          marca: "Hawk", 
          precio: 139.9, 
          tallas: ["M", "L"], 
          imagen: "/hombre/hawk/HA2.webp",
          expandido: false,
          isHovered: false,
          tallaSeleccionada: null
        },
        { 
          nombre: "Hawk HA3", 
          marca: "Hawk", 
          precio: 149.9, 
          tallas: ["S", "L"], 
          imagen: "/hombre/hawk/HA3.webp",
          expandido: false,
          isHovered: false,
          tallaSeleccionada: null
        },
        { 
          nombre: "Hawk HA4", 
          marca: "Hawk", 
          precio: 159.9, 
          tallas: ["S", "M"], 
          imagen: "/hombre/hawk/HA4.webp",
          expandido: false,
          isHovered: false,
          tallaSeleccionada: null
        },
        { 
          nombre: "Hawk HA5", 
          marca: "Hawk", 
          precio: 169.9, 
          tallas: ["M", "L"], 
          imagen: "/hombre/hawk/HA5.webp",
          expandido: false,
          isHovered: false,
          tallaSeleccionada: null
        },
        { 
          nombre: "Hawk HA6", 
          marca: "Hawk", 
          precio: 179.9, 
          tallas: ["L", "XL"], 
          imagen: "/hombre/hawk/HA6.webp",
          expandido: false,
          isHovered: false,
          tallaSeleccionada: null
        },
        { 
          nombre: "Hawk HA7", 
          marca: "Hawk", 
          precio: 189.9, 
          tallas: ["S", "M", "L"], 
          imagen: "/hombre/hawk/HA7.webp",
          expandido: false,
          isHovered: false,
          tallaSeleccionada: null
        },
        { 
          nombre: "Hawk HA8", 
          marca: "Hawk", 
          precio: 199.9, 
          tallas: ["M", "L"], 
          imagen: "/hombre/hawk/HA8.webp",
          expandido: false,
          isHovered: false,
          tallaSeleccionada: null
        },
        { 
          nombre: "Hawk HA9", 
          marca: "Hawk", 
          precio: 209.9, 
          tallas: ["S", "M"], 
          imagen: "/hombre/hawk/HA9.webp",
          expandido: false,
          isHovered: false,
          tallaSeleccionada: null
        },
        { 
          nombre: "Hawk HA10", 
          marca: "Hawk", 
          precio: 219.9, 
          tallas: ["M", "L", "XL"], 
          imagen: "/hombre/hawk/HA10.webp",
          expandido: false,
          isHovered: false,
          tallaSeleccionada: null
        },

        // 🔹 Topitp hombre
        { 
          nombre: "Topitp TH1", 
          marca: "Topitp", 
          precio: 129.9, 
          tallas: ["S", "M"], 
          imagen: "/hombre/topi/TH1.webp",
          expandido: false,
          isHovered: false,
          tallaSeleccionada: null
        },
        { 
          nombre: "Topitp TH2", 
          marca: "Topitp", 
          precio: 139.9, 
          tallas: ["M", "L"], 
          imagen: "/hombre/topi/TH2.webp",
          expandido: false,
          isHovered: false,
          tallaSeleccionada: null
        },
        { 
          nombre: "Topitp TH3", 
          marca: "Topitp", 
          precio: 149.9, 
          tallas: ["L", "XL"], 
          imagen: "/hombre/topi/TH3.webp",
          expandido: false,
          isHovered: false,
          tallaSeleccionada: null
        },
        { 
          nombre: "Topitp TH4", 
          marca: "Topitp", 
          precio: 159.9, 
          tallas: ["S", "L"], 
          imagen: "/hombre/topi/TH4.webp",
          expandido: false,
          isHovered: false,
          tallaSeleccionada: null
        },
        { 
          nombre: "Topitp TH5", 
          marca: "Topitp", 
          precio: 169.9, 
          tallas: ["S", "M", "L"], 
          imagen: "/hombre/topi/TH5.webp",
          expandido: false,
          isHovered: false,
          tallaSeleccionada: null
        },
        { 
          nombre: "Topitp TH6", 
          marca: "Topitp", 
          precio: 179.9, 
          tallas: ["M", "XL"], 
          imagen: "/hombre/topi/TH6.webp",
          expandido: false,
          isHovered: false,
          tallaSeleccionada: null
        },
        { 
          nombre: "Topitp TH7", 
          marca: "Topitp", 
          precio: 189.9, 
          tallas: ["S", "M"], 
          imagen: "/hombre/topi/TH7.webp",
          expandido: false,
          isHovered: false,
          tallaSeleccionada: null
        },
        { 
          nombre: "Topitp TH8", 
          marca: "Topitp", 
          precio: 199.9, 
          tallas: ["L", "XL"], 
          imagen: "/hombre/topi/TH8.webp",
          expandido: false,
          isHovered: false,
          tallaSeleccionada: null
        },
        { 
          nombre: "Topitp TH9", 
          marca: "Topitp", 
          precio: 209.9, 
          tallas: ["S", "L"], 
          imagen: "/hombre/topi/TH9.webp",
          expandido: false,
          isHovered: false,
          tallaSeleccionada: null
        },
        { 
          nombre: "Topitp TH10", 
          marca: "Topitp", 
          precio: 219.9, 
          tallas: ["M", "L", "XL"], 
          imagen: "/hombre/topi/TH10.webp",
          expandido: false,
          isHovered: false,
          tallaSeleccionada: null
        },
      ],
    };
  },
  computed: {
    productosFiltrados() {
      return this.productos.filter((p) => {
        const marcaOk = !this.filtro.marca || p.marca === this.filtro.marca;
        const tallaOk = !this.filtro.talla || p.tallas.includes(this.filtro.talla);
        return marcaOk && tallaOk;
      });
    },
    mostrarBotonVerMas() {
      // Mostrar botón si hay más productos para cargar
      return this.productosVisibles.length < this.productosFiltrados.length;
    },
  },
  methods: {
    toggleExpandir(producto) {
      producto.expandido = !producto.expandido;
    },
    
    seleccionarTalla(producto, talla) {
      producto.tallaSeleccionada = talla;
    },
    
    agregarAlCarrito(producto) {
      if (!producto.tallaSeleccionada) {
        this.mostrarNotificacion('⚠️ Por favor selecciona una talla antes de añadir al carrito', 'error');
        return;
      }
      
      const productoParaCarrito = {
        ...producto,
        talla: producto.tallaSeleccionada,
        cantidad: 1,
        precio: `S/ ${producto.precio}`,
        imagen: producto.imagen,
        image: producto.imagen
      };
      
      cartStore.addItem(productoParaCarrito);
      this.mostrarNotificacion(`✅ ${producto.nombre} - Talla ${producto.tallaSeleccionada} añadido al carrito`);
    },
    
    mostrarNotificacion(mensaje, tipo = 'success') {
      const toast = document.createElement('div');
      const backgroundColor = tipo === 'error' ? '#f44336' : '#00c853';
      
      toast.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${backgroundColor};
        color: white;
        padding: 12px 20px;
        border-radius: 4px;
        z-index: 10000;
        animation: slideIn 0.3s ease;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        font-family: 'Segoe UI', sans-serif;
        font-weight: 500;
      `;
      toast.textContent = mensaje;
      document.body.appendChild(toast);
      
      setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
          if (document.body.contains(toast)) {
            document.body.removeChild(toast);
          }
        }, 300);
      }, 3000);
    },
    
    cargarMasProductos() {
      // Calcular cuántos productos mostrar después de cargar más
      const productosActuales = this.productosVisibles.length;
      const nuevosProductos = this.productosFiltrados.slice(
        productosActuales, 
        productosActuales + this.productosPorCarga
      );
      
      // Agregar los nuevos productos a los visibles
      this.productosVisibles = [...this.productosVisibles, ...nuevosProductos];
    },
    
    inicializarProductosVisibles() {
      // Mostrar solo los primeros productos (2 filas de 3 = 6 productos)
      this.productosVisibles = this.productosFiltrados.slice(0, this.productosPorCarga);
    }
  },
  watch: {
    // Cuando cambien los filtros, reiniciar los productos visibles
    productosFiltrados: {
      handler() {
        this.inicializarProductosVisibles();
      },
      immediate: true
    }
  }
};
</script>

<style scoped>
/* ------------------- SECCIÓN HOMBRE --------------------- */
.hombre-section {
  position: relative;
  width: 100%;
  height: 70vh;
  overflow: hidden;
}

.imagen-hombre {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.titulo-hombre {
  position: absolute;
  left: 150px;
  top: 50%;
  transform: translateY(-50%);
  font-size: 7rem;
  color: #000;
  margin: 0;
}

/* ------------------- FILTROS --------------------- */
.filtro-section {
  width: 100%;
  padding: 20px 40px;
  background-color: #f5f5f5;
}

.filtro-container {
  display: flex;
  align-items: center;
  gap: 20px;
  flex-wrap: nowrap;
}

.filtro-item {
  display: flex;
  flex-direction: column;
}

.filtro-item select {
  padding: 10px;
  font-size: 1rem;
  border-radius: 8px;
  border: 1px solid #ccc;
  min-width: 120px;
}

/* ------------------- PRODUCTOS --------------------- */
.productos-section {
  padding: 40px;
  background-color: #fff;
}

.productos-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr); /* Siempre 3 columnas */
  gap: 25px;
  margin-bottom: 40px;
}

.producto-card {
  background: #fafafa;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  text-align: center;
  transition: all 0.3s ease;
  position: relative;
  padding-bottom: 60px; /* Espacio para el botón Ver Más */
}

.producto-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.15);
}

.producto-card img {
  width: 100%;
  height: 350px;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.producto-card:hover img {
  transform: scale(1.05);
}

.info-basica {
  padding: 15px;
}

.info-basica h3 {
  font-size: 1.2rem;
  margin: 10px 0 5px;
  color: #292E4B;
}

.marca {
  color: #666;
  font-size: 0.9rem;
  margin: 5px 0;
}

.precio {
  font-weight: bold;
  font-size: 1.3rem;
  margin: 10px 0;
  color:  rgb(236, 17, 17);
}

/* Información adicional - oculta por defecto */
.info-adicional {
  opacity: 0;
  max-height: 0;
  overflow: hidden;
  transition: all 0.3s ease;
  padding: 0 15px;
}

.info-adicional.mostrar {
  opacity: 1;
  max-height: 200px;
  padding: 15px;
}

.tallas {
  display: flex;
  justify-content: center;
  gap: 8px;
  margin-bottom: 15px;
  flex-wrap: wrap;
}

.talla {
  padding: 8px 12px;
  border: 1px solid #ccc;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.9rem;
  transition: all 0.2s;
  min-width: 40px;
}

.talla.activa,
.talla:hover {
  background-color: #292E4B;
  color: #fff;
  border-color: #292E4B;
}

.btn-agregar {
  background-color: #292E4B;
  color: #fff;
  border: none;
  padding: 12px 24px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s;
  width: 100%;
  font-weight: bold;
}

.btn-agregar:hover {
  background-color: #333;
  transform: translateY(-2px);
}

/* Botón Ver Más */
.ver-mas-container {
  display: flex;
  justify-content: center;
  margin-top: 30px;
}

.btn-ver-mas {
  background-color: #fff;
  color: #292E4B;
  border: 2px solid #292E4B;
  padding: 12px 30px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 1rem;
  font-weight: bold;
  transition: all 0.3s;
}

.btn-ver-mas:hover {
  background-color: #292E4B;
  color: #fff;
  transform: translateY(-2px);
}

/* Estados para tarjetas expandidas */
.producto-card.expandido {
  padding-bottom: 15px;
}

.producto-card.expandido .info-adicional {
  opacity: 1;
  max-height: 200px;
  padding: 15px;
}

.producto-card.expandido .btn-ver-mas {
  position: relative;
  bottom: auto;
  left: auto;
  transform: none;
  margin: 10px 15px 0;
  width: calc(100% - 30px);
}

/* Responsive */
@media (max-width: 1024px) {
  .productos-grid {
    grid-template-columns: repeat(2, 1fr); /* 2 columnas en tablets */
  }
}

@media (max-width: 768px) {
  .titulo-hombre {
    left: 50%;
    transform: translateX(-50%) translateY(-50%);
    font-size: 4rem;
    text-align: center;
  }
  
  .filtro-container {
    flex-direction: column;
    align-items: flex-start;
  }
  
  .productos-grid {
    grid-template-columns: 1fr; /* 1 columna en móviles */
    gap: 20px;
  }
  
  .producto-card img {
    height: 300px;
  }
}

/* Animaciones para las notificaciones */
@keyframes slideIn {
  from {
    transform: translateX(100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}

@keyframes slideOut {
  from {
    transform: translateX(0);
    opacity: 1;
  }
  to {
    transform: translateX(100%);
    opacity: 0;
  }
}

/* Asegurar que las notificaciones estén por encima de todo */
.producto-card {
  position: relative;
  z-index: 1;
}
</style>