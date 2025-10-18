<template>
  <section class="inicio" id="inicio">
    <!-- 🔹 Carrusel -->
    <div class="carousel">
      <!-- Flecha izquierda -->
      <button class="arrow left" @click="prevImage">
        <i class="fas fa-chevron-left"></i>
      </button>

      <!-- Imagen actual -->
      <div class="carousel-image">
        <img :src="images[currentImage]" alt="Promoción" />
      </div>

      <!-- 🔹 Solo mostrar texto si NO es la primera imagen -->
      <div
        class="carousel-text"
        v-if="currentImage !== 0"
      >
        <h2>{{ carouselText[currentImage].titulo }}</h2>
        <p>{{ carouselText[currentImage].subtitulo }}</p>
        <button class="cta-btn">VER COLECCIÓN</button>
      </div>

      <!-- Flecha derecha -->
      <button class="arrow right" @click="nextImage">
        <i class="fas fa-chevron-right"></i>
      </button>
    </div>

    <!-- Indicadores -->
    <div class="indicators">
      <span
        v-for="(img, index) in images"
        :key="index"
        :class="{ active: index === currentImage }"
        @click="goToImage(index)"
      ></span>
    </div>

    <!-- 🔽 Flecha hacia abajo -->
    <div class="arrow-down" @click="scrollToNextSection">
      <i class="fas fa-chevron-down"></i>
    </div>
  </section>

  <!-- 🔹 Siguiente sección: dos imágenes grandes lado a lado -->
  <section class="next-section">
    <div class="image-split">
      <!-- Imagen izquierda -->
      <div class="image-left">
        <img src="/inicio/s1.webp" alt="Colección izquierda" />
        <div class="image-text">
          <h2>Casacas</h2>
          <p>Hasta 50% dscto.</p>
          <button class="cta-btn">COMPRAR EN LOOK</button>
        </div>
      </div>

      <!-- Imagen derecha -->
      <div class="image-right">
        <img src="/inicio/s2.webp" alt="Colección derecha" />
        <div class="image-text">
          <h2>Blusas</h2>
          <p>Hasta 50% dscto.</p>
          <button class="cta-btn">COMPRAR EN LOOK</button>
        </div>
      </div>
    </div>
  </section>

  <!-- 🔹 SECCIÓN NOVEDADES MUJERES CON TALLAS -->
  <section class="novedades">
    <h2>Mujeres</h2>

    <div class="video-carousel-container">
      <button class="arrow left" @click="prevVideo">
        <i class="fas fa-chevron-left"></i>
      </button>

      <div class="video-carousel">
        <div 
          class="video-item" 
          v-for="(video, index) in visibleVideos" 
          :key="index"
          @mouseenter="setActiveVideo(index)"
          @mouseleave="clearActiveVideo(index)"
          :class="{ active: activeVideoIndex === index }"
        >
          <!-- Botón "Ver más" en la esquina superior derecha -->
          <router-link to="/mujer" class="ver-mas-btn">
            <span>Ver más</span>
            <i class="fas fa-chevron-right"></i>
          </router-link>
          
          <div class="video-wrapper">
            <video
              :ref="'videoMujeres' + getVideoRefIndex(index)"
              :src="video.src"
              muted
              loop
              preload="metadata"
            ></video>
            <div class="video-overlay">
              <button class="play-btn" @click="togglePlay(index)">
                <i :class="videoPlaying === index ? 'fas fa-pause' : 'fas fa-play'"></i>
              </button>
            </div>
          </div>
          <div class="product-info">
            <h3>{{ video.nombre }}</h3>
            <p class="precio">{{ video.precio }}</p>
            <div class="product-details">
              <div class="tallas-selector">
                <label>Talla:</label>
                <select v-model="video.tallaSeleccionada" class="talla-select">
                  <option 
                    v-for="talla in video.tallas" 
                    :key="talla" 
                    :value="talla"
                  >
                    {{ talla }}
                  </option>
                </select>
              </div>
              <button class="btn-agregar" @click="addToCart(video, video.tallaSeleccionada)">
                Agregar al carrito
              </button>
            </div>
          </div>
        </div>
      </div>

      <button class="arrow right" @click="nextVideo">
        <i class="fas fa-chevron-right"></i>
      </button>
    </div>
  </section>

  <!-- ------------------------Seccion 4----------------------------- -->
  <section class="jeans-section">
    <!-- Contenedor principal del carrusel -->
    <div class="jeans-carousel-container">
      <!-- 🟦 Columna izquierda (Título y controles) -->
      <div class="jeans-left">
        <div class="jeans-box">
          <h2>{{ currentCollection.title }}</h2>
        </div>

        <div class="jeans-extra">
          <p>{{ currentCollection.description }}</p>
          <hr class="divider" />
          <div class="nav-buttons">
            <button class="nav-btn" @click="prevCollection">←</button>
            <button class="nav-btn" @click="nextCollection">→</button>
          </div>
        </div>
      </div>

      <!-- 🟩 Columna central (Video) -->
      <div class="jeans-center">
        <video :key="currentCollectionIndex" autoplay muted loop class="jeans-video">
          <source :src="currentCollection.video" type="video/mp4" />
          Tu navegador no soporta el elemento video.
        </video>
      </div>

      <!-- 🟧 Columna derecha (Productos) -->
      <div class="jeans-right">
        <div v-for="(product, index) in currentCollection.products" :key="index" class="product">
          <img :src="product.image" alt="Producto" class="product-img" />
          <div class="product-info">
            <h3 class="product-name">{{ product.name }}</h3>
            <p class="product-brand">{{ product.brand }}</p>
            <p class="product-price">{{ product.price }}</p>
            <p class="product-old-price">{{ product.oldPrice }}</p>
            <div class="product-sizes">
              <select v-model="product.tallaSeleccionada" class="talla-select">
                <option 
                  v-for="size in product.sizes" 
                  :key="size" 
                  :value="size"
                >
                  {{ size }}
                </option>
              </select>
            </div>
            <button class="btn-agregar" @click="addToCart(product, product.tallaSeleccionada)">
              Agregar al carrito
            </button>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Indicadores del carrusel -->
    <div class="carousel-indicators">
      <span 
        v-for="(collection, index) in collections" 
        :key="index" 
        :class="{ active: currentCollectionIndex === index }"
        @click="goToCollection(index)"
      ></span>
    </div>
  </section>

  <!-- 🔹 Siguiente sección: dos imágenes grandes lado a lado -->
  <section class="next-section">
    <div class="image-split">
      <!-- Imagen izquierda -->
      <div class="image-left">
        <img src="/inicio/pol.webp" alt="Colección izquierda" />
        <div class="image-text">
          <h2>Polos</h2>
          <p>Hasta 50% dscto.</p>
          <button class="cta-btn">COMPRAR EN LOOK</button>
        </div>
      </div>

      <!-- Imagen derecha -->
      <div class="image-right">
        <img src="/inicio/cam.webp" alt="Colección derecha" />
        <div class="image-text">
          <h2>Camisas</h2>
          <p>Hasta 50% dscto.</p>
          <button class="cta-btn">COMPRAR EN LOOK</button>
        </div>
      </div>
    </div>
  </section>

  <!-- 🔹 SECCIÓN NOVEDADES HOMBRES CON TALLAS -->
  <section class="novedades">
    <h2>Hombres</h2>

    <div class="video-carousel-container">
      <button class="arrow left" @click="prevVideo2">
        <i class="fas fa-chevron-left"></i>
      </button>

      <div class="video-carousel">
        <div 
          class="video-item" 
          v-for="(video, index) in visibleVideos2" 
          :key="index"
          @mouseenter="setActiveVideo2(index)"   
          @mouseleave="clearActiveVideo2(index)"        
          :class="{ active: activeVideoIndex2 === index }"
        >
          <!-- Botón "Ver más" en la esquina superior derecha -->
          <router-link to="/hombre" class="ver-mas-btn">
            <span>Ver más</span>
            <i class="fas fa-chevron-right"></i>
          </router-link>
          
          <div class="video-wrapper">
            <video
              :ref="'videoHombres' + getVideoRefIndex2(index)"
              :src="video.src"
              muted
              loop
              preload="metadata"
            ></video>
            <div class="video-overlay">
              <button class="play-btn" @click="togglePlay2(index)">
                <i :class="videoPlaying2 === index ? 'fas fa-pause' : 'fas fa-play'"></i>
              </button>
            </div>
          </div>
          <div class="product-info">
            <h3>{{ video.nombre }}</h3>
            <p class="precio">{{ video.precio }}</p>
            <div class="product-details">
              <div class="tallas-selector">
                <label>Talla:</label>
                <select v-model="video.tallaSeleccionada" class="talla-select">
                  <option 
                    v-for="talla in video.tallas" 
                    :key="talla" 
                    :value="talla"
                  >
                    {{ talla }}
                  </option>
                </select>
              </div>
              <button class="btn-agregar" @click="addToCart(video, video.tallaSeleccionada)">
                Agregar al carrito
              </button>
            </div>
          </div>
        </div>
      </div>

      <button class="arrow right" @click="nextVideo2">
        <i class="fas fa-chevron-right"></i>
      </button>
    </div>
  </section>

  <!-- 🔹 Siguiente sección: dos imágenes grandes lado a lado -->
  <section class="next-section">
    <div class="image-split">
      <!-- Imagen izquierda -->
      <div class="image-left">
        <img src="/inicio/niño.webp" alt="Colección izquierda" />
        <div class="image-text">
          <h2>Polos</h2>
          <p>Hasta 50% dscto.</p>
          <button class="cta-btn">COMPRAR EN LOOK</button>
        </div>
      </div>

      <!-- Imagen derecha -->
      <div class="image-right">
        <img src="/inicio/chomp.webp" alt="Colección derecha" />
        <div class="image-text">
          <h2>Chompas, Casacas y Chalecos</h2>
          <p>Hasta 50% dscto.</p>
          <button class="cta-btn">COMPRAR EN LOOK</button>
        </div>
      </div>
    </div>
  </section>

  <!-- 🔹 SECCIÓN NOVEDADES NIÑOS CON TALLAS -->
  <section class="novedades">
    <h2>NIÑOS</h2>

    <div class="video-carousel-container">
      <button class="arrow left" @click="prevVideo3">
        <i class="fas fa-chevron-left"></i>
      </button>

      <div class="video-carousel">
        <div 
          class="video-item" 
          v-for="(video, index) in visibleVideos3" 
          :key="index"
          @mouseenter="setActiveVideo3(index)"   
          @mouseleave="clearActiveVideo3(index)"        
          :class="{ active: activeVideoIndex3 === index }"
        >
          <!-- Botón "Ver más" en la esquina superior derecha -->
          <router-link to="/infantil" class="ver-mas-btn">
            <span>Ver más</span>
            <i class="fas fa-chevron-right"></i>
          </router-link>
          
          <div class="video-wrapper">
            <video
              :ref="'videoNinos' + getVideoRefIndex3(index)"
              :src="video.src"
              muted
              loop
              preload="metadata"
            ></video>
            <div class="video-overlay">
              <button class="play-btn" @click="togglePlay3(index)">
                <i :class="videoPlaying3 === index ? 'fas fa-pause' : 'fas fa-play'"></i>
              </button>
            </div>
          </div>
          <div class="product-info">
            <h3>{{ video.nombre }}</h3>
            <p class="precio">{{ video.precio }}</p>
            <div class="product-details">
              <div class="tallas-selector">
                <label>Talla:</label>
                <select v-model="video.tallaSeleccionada" class="talla-select">
                  <option 
                    v-for="talla in video.tallas" 
                    :key="talla" 
                    :value="talla"
                  >
                    {{ talla }}
                  </option>
                </select>
              </div>
              <button class="btn-agregar" @click="addToCart(video, video.tallaSeleccionada)">
                Agregar al carrito
              </button>
            </div>
          </div>
        </div>
      </div>

      <button class="arrow right" @click="nextVideo3">
        <i class="fas fa-chevron-right"></i>
      </button>
    </div>
  </section>

  <section class="estilo-topitop" id="EstiloTopiTop">
    <div class="headerr">
      <h2>Estilo Topitop</h2>
      <p class="lead">Síguenos en Instagram y descubre más de nuestra nueva colección</p>
    </div>

    <div class="gallery">
      <!-- Columna 1 -->
      <div class="card">
        <img src="/inicio/ES1.webp" alt="Imagen 1">
      </div>

      <!-- Columna 2 (más ancha) -->
      <div class="card wide">
        <img src="/inicio/ES2.webp" alt="Imagen 2">
      </div>

      <!-- Columna 3 -->
      <div class="card">
        <img src="/inicio/ES3.webp" alt="Imagen 3">
      </div>

      <!-- Columna 4 (una arriba y otra abajo) -->
      <div class="stacked">
        <div class="card">
          <img src="/inicio/ES4.webp" alt="Imagen Arriba">
        </div>
        <div class="card">
          <img src="/inicio/ES5.webp" alt="Imagen Abajo">
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import { cartStore } from "../store/cart";
export default {
  name: "HomeView",
  data() {
    return {
      /* 🖼 Carrusel de imágenes */
      currentImage: 0,
      images: [
        "/inicio/1.webp",
        "/inicio/2.webp",
        "/inicio/3.webp",
        "/inicio/4.webp",
      ],
      carouselText: [
        { titulo: "Demin", subtitulo: "Hasta 50% dscto. en miles de prendas" },
        { titulo: "Mujer", subtitulo: "Estilo y confort a tu alcance" },
        { titulo: "Hombre", subtitulo: "Moda divertida para los más pequeños" },
        { titulo: "Infantil", subtitulo: "La colección clásica que nunca falla" },
      ],

      /* 🎥 Carrusel de videos MUJERES CON TALLAS */
      currentVideoIndex: 0,
      videosPerView: 5,
      activeVideoIndex: -1,
      videoPlaying: -1,
      videos: [
        {
          src: "/novedades/n1.mp4",
          nombre: "Xiomem Jean Mujer",
          precio: "S/ 129.90",
          tallas: ["S", "M", "L", "XL"],
          tallaSeleccionada: "S"
        },
        {
          src: "/novedades/n2.mp4",
          nombre: "Chaqueta Oversize Mujer",
          precio: "S/ 179.90",
          tallas: ["S", "M", "L"],
          tallaSeleccionada: "S"
        },
        {
          src: "/novedades/n3.mp4",
          nombre: "Top Crop Negro",
          precio: "S/ 81.90",
          tallas: ["XS", "S", "M"],
          tallaSeleccionada: "XS"
        },
        {
          src: "/novedades/n5.mp4",
          nombre: "Top Crop Negro",
          precio: "S/ 29.90",
          tallas: ["XS", "S", "M"],
          tallaSeleccionada: "XS"
        },
        {
          src: "/novedades/n6.mp4",
          nombre: "Top Crop Negro",
          precio: "S/ 199.90",
          tallas: ["XS", "S", "M"],
          tallaSeleccionada: "XS"
        },
        {
          src: "/novedades/n7.mp4",
          nombre: "Top Crop Negro",
          precio: "S/ 259.90",
          tallas: ["XS", "S", "M"],
          tallaSeleccionada: "XS"
        },
        {
          src: "/novedades/n8.mp4",
          nombre: "Top Crop Negro",
          precio: "S/ 189.90",
          tallas: ["XS", "S", "M"],
          tallaSeleccionada: "XS"
        },
      ],

      /* 🎥 Carrusel de videos HOMBRES CON TALLAS */
      currentVideoIndex2: 0,
      videosPerView2: 5,
      activeVideoIndex2: -1,
      videoPlaying2: -1,
      videos2: [
        { 
          src: "/novedades/H1.mp4", 
          nombre: "Casaca Denim Hombre", 
          precio: "S/ 249.90", 
          tallas: ["S", "M", "L", "XL"],
          tallaSeleccionada: "S"
        },
        { 
          src: "/novedades/H2.mp4", 
          nombre: "Polo Oversize Beige", 
          precio: "S/ 129.90", 
          tallas: ["S", "M", "L"],
          tallaSeleccionada: "S"
        },
        { 
          src: "/novedades/H3.mp4", 
          nombre: "Jogger Negro", 
          precio: "S/ 159.90", 
          tallas: ["S", "M", "L", "XL"],
          tallaSeleccionada: "S"
        },
        { 
          src: "/novedades/H4.mp4", 
          nombre: "Camisa Casual", 
          precio: "S/ 139.90", 
          tallas: ["S", "M", "L"],
          tallaSeleccionada: "S"
        },
        { 
          src: "/novedades/H5.mp4", 
          nombre: "Chaqueta Cuero Sintético", 
          precio: "S/ 259.90", 
          tallas: ["M", "L", "XL"],
          tallaSeleccionada: "M"
        },
        { 
          src: "/novedades/H6.mp4", 
          nombre: "Jeans Slim Fit", 
          precio: "S/ 199.90", 
          tallas: ["S", "M", "L", "XL"],
          tallaSeleccionada: "S"
        },
        { 
          src: "/novedades/H7.mp4", 
          nombre: "Parka Militar", 
          precio: "S/ 299.90", 
          tallas: ["S", "M", "L"],
          tallaSeleccionada: "S"
        },
      ],

      /* 🎥 Carrusel de videos NIÑOS CON TALLAS */
      currentVideoIndex3: 0,
      videosPerView3: 5,
      activeVideoIndex3: -1,
      videoPlaying3: -1,
      videos3: [
        { 
          src: "/novedades/NI1.mp4", 
          nombre: "Polo Infantil Azul", 
          precio: "S/ 49.90", 
          tallas: ["4", "6", "8", "10"],
          tallaSeleccionada: "4"
        },
        { 
          src: "/novedades/NI2.mp4", 
          nombre: "Jeans Niños", 
          precio: "S/ 69.90", 
          tallas: ["6", "8", "10", "12"],
          tallaSeleccionada: "6"
        },
        { 
          src: "/novedades/NI3.mp4", 
          nombre: "Camiseta Dinosaurio", 
          precio: "S/ 39.90", 
          tallas: ["4", "6", "8"],
          tallaSeleccionada: "4"
        },
        { 
          src: "/novedades/NI4.mp4", 
          nombre: "Chaqueta Infantil", 
          precio: "S/ 89.90", 
          tallas: ["6", "8", "10"],
          tallaSeleccionada: "6"
        },
        { 
          src: "/novedades/NI5.mp4", 
          nombre: "Short Deportivo", 
          precio: "S/ 34.90", 
          tallas: ["4", "6", "8", "10"],
          tallaSeleccionada: "4"
        },
        { 
          src: "/novedades/NI6.mp4", 
          nombre: "Polerón con Capucha", 
          precio: "S/ 79.90", 
          tallas: ["6", "8", "10", "12"],
          tallaSeleccionada: "6"
        },
        { 
          src: "/novedades/NI7.mp4", 
          nombre: "Conjunto Deportivo", 
          precio: "S/ 99.90", 
          tallas: ["4", "6", "8"],
          tallaSeleccionada: "4"
        },
      ],

      /* 🎯 SECCIÓN 4 - Carrusel de colecciones CON TALLAS */
      currentCollectionIndex: 0,
      collections: [
        {
          title: "Jeans on Jeans",
          description: "Arma tu armario cápsula con estas prendas",
          video: "/cuartasec/jeans.mp4",
          products: [
            {
              image: "/cuartasec/produc1.webp",
              name: "Jean Mujer Ibiza Total Dirty Green",
              brand: "Xiomi",
              price: "S/ 107.94",
              oldPrice: "S/ 179.90",
              sizes: ["S", "M", "L"],
              tallaSeleccionada: "S"
            },
            {
              image: "/cuartasec/produc2.webp",
              name: "Blusa Mujer Oriana Total Smok Bleach",
              brand: "Xiomi",
              price: "S/ 77.94",
              oldPrice: "S/ 129.90",
              sizes: ["S", "M", "L"],
              tallaSeleccionada: "S"
            },
            {
              image: "/cuartasec/produc3.webp",
              name: "Blusa Mujer Jana Total Frost Bleach",
              brand: "Xiomi",
              price: "S/ 83.94",
              oldPrice: "S/ 139.90",
              sizes: ["S", "M", "L"],
              tallaSeleccionada: "S"
            },
          ]
        },
        {
          title: "Retro Sport",
          description: "La nueva colección Retro Sport x Hawk llegó para marcar el ritmo.",
          video: "/cuartasec/sport.mp4",
          products: [
            {
              image: "/cuartasec/sport1.webp",
              name: "Jean Mujer Ibiza Total Dirty Green",
              brand: "Xiomi",
              price: "S/ 107.94",
              oldPrice: "S/ 179.90",
              sizes: ["S", "M", "L"],
              tallaSeleccionada: "S"
            },
            {
              image: "/cuartasec/sport2.webp",
              name: "Blusa Mujer Oriana Total Smok Bleach",
              brand: "Xiomi",
              price: "S/ 77.94",
              oldPrice: "S/ 129.90",
              sizes: ["S", "M", "L"],
              tallaSeleccionada: "S"
            },
            {
              image: "/cuartasec/sport3.webp",
              name: "Blusa Mujer Jana Total Frost Bleach",
              brand: "Xiomi",
              price: "S/ 83.94",
              oldPrice: "S/ 139.90",
              sizes: ["S", "M", "L"],
              tallaSeleccionada: "S"
            },
          ]
        },
        {
          title: "Xiomi",
          description: "Elige el look perfecto para esa salida.",
          video: "/cuartasec/xiomi.mp4",
          products: [
            {
              image: "/cuartasec/xiomi1.webp",
              name: "Jean Mujer Ibiza Total Dirty Green",
              brand: "Xiomi",
              price: "S/ 107.94",
              oldPrice: "S/ 179.90",
              sizes: ["S", "M", "L"],
              tallaSeleccionada: "S"
            },
            {
              image: "/cuartasec/xiomi2.webp",
              name: "Blusa Mujer Oriana Total Smok Bleach",
              brand: "Xiomi",
              price: "S/ 77.94",
              oldPrice: "S/ 129.90",
              sizes: ["S", "M", "L"],
              tallaSeleccionada: "S"
            },
          ]
        }
      ]
    };
  },
  computed: {
    visibleVideos() {
      const start = this.currentVideoIndex;
      const end = start + this.videosPerView;
      return this.videos.slice(start, end);
    },

    visibleVideos2() {
      const start = this.currentVideoIndex2;
      const end = start + this.videosPerView2;
      return this.videos2.slice(start, end);
    },

    visibleVideos3() {
      const start = this.currentVideoIndex3;
      const end = start + this.videosPerView3;
      return this.videos3.slice(start, end);
    },

    currentCollection() {
      return this.collections[this.currentCollectionIndex];
    }
  },
  methods: {
    /* Métodos carrusel imágenes */
    nextImage() {
      this.currentImage = (this.currentImage + 1) % this.images.length;
    },
    prevImage() {
      this.currentImage =
        (this.currentImage - 1 + this.images.length) % this.images.length;
    },
    goToImage(index) {
      this.currentImage = index;
    },
    scrollToNextSection() {
      const nextSection = document.querySelector(".next-section");
      if (nextSection) {
        nextSection.scrollIntoView({ behavior: "smooth" });
      }
    },

    /* Métodos carrusel videos MUJERES */
    nextVideo() {
      if (this.currentVideoIndex + this.videosPerView < this.videos.length) {
        this.currentVideoIndex++;
      }
    },
    prevVideo() {
      if (this.currentVideoIndex > 0) {
        this.currentVideoIndex--;
      }
    },

    getVideoRefIndex(index) {
      return this.currentVideoIndex + index;
    },

    setActiveVideo(index) {
      this.activeVideoIndex = index;
      const videoRef = 'videoMujeres' + this.getVideoRefIndex(index);
      const videoElement = this.$refs[videoRef] ? this.$refs[videoRef][0] : null;
      
      if (videoElement && this.videoPlaying !== index) {
        videoElement.play().catch(e => console.log("Error reproduciendo video:", e));
        this.videoPlaying = index;
      }
    },

    clearActiveVideo(index) {
      const videoRef = 'videoMujeres' + this.getVideoRefIndex(index);
      const videoElement = this.$refs[videoRef] ? this.$refs[videoRef][0] : null;
      
      if (videoElement && this.videoPlaying === index) {
        videoElement.pause();
        this.videoPlaying = -1;
      }
      this.activeVideoIndex = -1;
    },

    togglePlay(index) {
      const videoRef = 'videoMujeres' + this.getVideoRefIndex(index);
      const videoElement = this.$refs[videoRef] ? this.$refs[videoRef][0] : null;
      
      if (!videoElement) return;

      if (this.videoPlaying === index) {
        videoElement.pause();
        this.videoPlaying = -1;
      } else {
        if (this.videoPlaying !== -1) {
          const currentVideoRef = 'videoMujeres' + this.getVideoRefIndex(this.videoPlaying);
          const currentVideoElement = this.$refs[currentVideoRef] ? this.$refs[currentVideoRef][0] : null;
          if (currentVideoElement) {
            currentVideoElement.pause();
          }
        }
        
        videoElement.play().catch(e => console.log("Error reproduciendo video:", e));
        this.videoPlaying = index;
      }
    },

    /* 🎥 MÉTODOS CARRUSEL HOMBRES */
    nextVideo2() {
      if (this.currentVideoIndex2 + this.videosPerView2 < this.videos2.length) {
        this.currentVideoIndex2++;
      }
    },

    prevVideo2() {
      if (this.currentVideoIndex2 > 0) {
        this.currentVideoIndex2--;
      }
    },

    getVideoRefIndex2(index) {
      return this.currentVideoIndex2 + index;
    },

    setActiveVideo2(index) {
      this.activeVideoIndex2 = index;
      const videoRef = 'videoHombres' + this.getVideoRefIndex2(index);
      const videoElement = this.$refs[videoRef] ? this.$refs[videoRef][0] : null;
      
      if (videoElement && this.videoPlaying2 !== index) {
        videoElement.play().catch(e => console.log("Error reproduciendo video:", e));
        this.videoPlaying2 = index;
      }
    },

    clearActiveVideo2(index) {
      const videoRef = 'videoHombres' + this.getVideoRefIndex2(index);
      const videoElement = this.$refs[videoRef] ? this.$refs[videoRef][0] : null;
      
      if (videoElement && this.videoPlaying2 === index) {
        videoElement.pause();
        this.videoPlaying2 = -1;
      }
      this.activeVideoIndex2 = -1;
    },

    togglePlay2(index) {
      const videoRef = 'videoHombres' + this.getVideoRefIndex2(index);
      const videoElement = this.$refs[videoRef] ? this.$refs[videoRef][0] : null;
      
      if (!videoElement) return;

      if (this.videoPlaying2 === index) {
        videoElement.pause();
        this.videoPlaying2 = -1;
      } else {
        if (this.videoPlaying2 !== -1) {
          const currentVideoRef = 'videoHombres' + this.getVideoRefIndex2(this.videoPlaying2);
          const currentVideoElement = this.$refs[currentVideoRef] ? this.$refs[currentVideoRef][0] : null;
          if (currentVideoElement) {
            currentVideoElement.pause();
          }
        }
        
        videoElement.play().catch(e => console.log("Error reproduciendo video:", e));
        this.videoPlaying2 = index;
      }
    },

    /* 🎥 MÉTODOS CARRUSEL NIÑOS */
    nextVideo3() {
      if (this.currentVideoIndex3 + this.videosPerView3 < this.videos3.length) {
        this.currentVideoIndex3++;
      }
    },

    prevVideo3() {
      if (this.currentVideoIndex3 > 0) {
        this.currentVideoIndex3--;
      }
    },

    getVideoRefIndex3(index) {
      return this.currentVideoIndex3 + index;
    },

    setActiveVideo3(index) {
      this.activeVideoIndex3 = index;
      const videoRef = 'videoNinos' + this.getVideoRefIndex3(index);
      const videoElement = this.$refs[videoRef] ? this.$refs[videoRef][0] : null;
      
      if (videoElement && this.videoPlaying3 !== index) {
        videoElement.play().catch(e => console.log("Error reproduciendo video:", e));
        this.videoPlaying3 = index;
      }
    },

    clearActiveVideo3(index) {
      const videoRef = 'videoNinos' + this.getVideoRefIndex3(index);
      const videoElement = this.$refs[videoRef] ? this.$refs[videoRef][0] : null;
      
      if (videoElement && this.videoPlaying3 === index) {
        videoElement.pause();
        this.videoPlaying3 = -1;
      }
      this.activeVideoIndex3 = -1;
    },

    togglePlay3(index) {
      const videoRef = 'videoNinos' + this.getVideoRefIndex3(index);
      const videoElement = this.$refs[videoRef] ? this.$refs[videoRef][0] : null;
      
      if (!videoElement) return;

      if (this.videoPlaying3 === index) {
        videoElement.pause();
        this.videoPlaying3 = -1;
      } else {
        if (this.videoPlaying3 !== -1) {
          const currentVideoRef = 'videoNinos' + this.getVideoRefIndex3(this.videoPlaying3);
          const currentVideoElement = this.$refs[currentVideoRef] ? this.$refs[currentVideoRef][0] : null;
          if (currentVideoElement) {
            currentVideoElement.pause();
          }
        }
        
        videoElement.play().catch(e => console.log("Error reproduciendo video:", e));
        this.videoPlaying3 = index;
      }
    },

    /* 🔹 Métodos para el carrusel de la sección 4 */
    nextCollection() {
      this.currentCollectionIndex = (this.currentCollectionIndex + 1) % this.collections.length;
    },
    prevCollection() {
      this.currentCollectionIndex = (this.currentCollectionIndex - 1 + this.collections.length) % this.collections.length;
    },
    goToCollection(index) {
      this.currentCollectionIndex = index;
    },

    // ----------------Agregar al carrito MEJORADO------------------
    addToCart(product, tallaSeleccionada = null) {
      // Validar que se haya seleccionado una talla
      if (!tallaSeleccionada) {
        this.mostrarNotificacion('Por favor selecciona una talla', 'error');
        return;
      }
      
      // Determinar el nombre
      const nombre = product.nombre || product.name;
      
      // Determinar el precio
      const precio = product.precio || product.price;
      
      const productToAdd = {
        nombre: nombre,
        precio: precio,
        src: product.src, // Para productos de video
        image: product.image, // Para productos de jeans
        talla: tallaSeleccionada,
        cantidad: 1
      };
      
      cartStore.addItem(productToAdd);
      
      // Mostrar notificación
      this.mostrarNotificacion(`${nombre} (Talla: ${tallaSeleccionada}) agregado al carrito`);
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
    }
  }
};
</script>


<style scoped>
/* 🔹 Sección principal tipo "hero" */
.inicio {
  position: relative;
  width: 100%;
  height: 100vh;
  overflow: hidden;
  color: #333;
}

/* 🔹 Carrusel */
.carousel {
  position: relative;
  width: 100%;
  height: 100%;
}

.carousel-image {
  width: 100%;
  height: 100%;
}

.carousel-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: opacity 0.6s ease-in-out;
}

/* 🔹 Flechas laterales */
.arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: rgba(41, 46, 75, 0.7);
  color: #fff;
  border: none;
  font-size: 2rem;
  padding: 0.6rem 1rem;
  cursor: pointer;
  border-radius: 50%;
  z-index: 10;
  transition: background 0.3s;
}

.arrow:hover {
  background: rgba(41, 46, 75, 0.9);
}

.arrow.left {
  left: 30px;
}

.arrow.right {
  right: 30px;
}

/* 🔹 Indicadores */
.indicators {
  position: absolute;
  bottom: 70px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 10px;
}

.indicators span {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: #ccc;
  cursor: pointer;
  transition: background 0.3s;
}

.indicators span.active {
  background: #fff;
}

/* 🔹 Texto sobre las imágenes del carrusel */
.carousel-text {
  position: absolute;
  bottom: 120px;      /* 📍 Un poco más arriba del borde inferior */
  left: 70px;         /* 📍 Separado del borde izquierdo */
  color: white;
  text-align: left;
  z-index: 5;
  max-width: 500px;
}

.carousel-text h2 {
  font-size: 3.5rem;   /* Un poco más grande */
  font-weight: 700;
  margin-bottom: 12px;
  text-transform: uppercase;
  line-height: 1.1;
}

.carousel-text p {
  font-size: 1.3rem;
  margin-bottom: 28px;
  max-width: 400px;
}

.carousel-text .cta-btn {
  background: transparent;
  color: white;
  border: 2px solid white;
  padding: 12px 30px;
  font-size: 1rem;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.3s ease;
}

.carousel-text .cta-btn:hover {
  background: rgb(236, 17, 17);
  color: white;
}

/* 🔹 Flecha hacia abajo */
.arrow-down {
  position: absolute;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  cursor: pointer;
  animation: bounce 2s infinite;
}

.arrow-down i {
  font-size: 2rem;
  color: white;
  background: rgba(41, 46, 75, 0.7);
  padding: 0.6rem 0.8rem;
  border-radius: 50%;
  transition: background 0.3s;
}

.arrow-down i:hover {
  background: rgba(41, 46, 75, 0.9);
}

@keyframes bounce {
  0%, 20%, 50%, 80%, 100% { transform: translate(-50%, 0); }
  40% { transform: translate(-50%, -10px); }
  60% { transform: translate(-50%, -5px); }
}

/* ------------------------- SECCIÓN 2 ---------------------------- */
.next-section {
  width: 100%;
  min-height: 100vh;
  padding: 60px 2%;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #fff;
}

.image-split {
  display: flex;
  width: 100%;
  gap: 20px;
}

.image-left,
.image-right {
  position: relative;
  flex: 1;
  overflow: hidden;
}

.image-left img,
.image-right img {
  width: 100%;
  height: 100vh;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.image-left img:hover,
.image-right img:hover {
  transform: scale(1.05);
}

/* 🔹 Texto sobre las imágenes (ajustado igual que el carrusel) */
.image-text {
  position: absolute;
  bottom: 120px;     /* 📍 Mismo margen desde abajo */
  left: 70px;        /* 📍 Mismo margen desde la izquierda */
  color: white;
  text-align: left;
  z-index: 5;
  max-width: 400px;
}

.image-text h2 {
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 10px;
  letter-spacing: 1px;
  text-transform: uppercase;
}

.image-text p {
  font-size: 1.1rem;
  margin-bottom: 20px;
}

.image-text .cta-btn {
  background: transparent;
  color: white;
  border: 2px solid white;
  padding: 12px 30px;
  font-size: 1rem;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.3s ease;
}

.image-text .cta-btn:hover {
  background: rgb(236, 17, 17);
  color: white;
}

/* ------------------------- SECCIÓN NOVEDADES 3 ---------------------------- */
.novedades {
  padding: 80px 2%;
  background: #ffffff;
  text-align: center;
  width: 100%;
  overflow: hidden;
}

.novedades h2 {
  font-size: 2.8rem;
  margin-bottom: 50px;
  color: #333;
  text-transform: uppercase;
  letter-spacing: 1.5px;
  font-weight: 700;
}

.video-carousel-container {
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  max-width: 100%; /* Cambiado para ocupar todo el ancho disponible */
  margin: 0 auto;
  padding: 0 20px;
}

.video-carousel {
  display: flex;
  gap: 15px; /* Reducido de 25px a 15px para más espacio */
  overflow: hidden;
  width: 100%;
  justify-content: flex-start;
  padding: 10px 0;
}

.video-item {
  flex: 0 0 calc(20% - 12px); /* Ajustado para 5 elementos (100% / 5 = 20%) */
  display: flex;
  flex-direction: column;
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1);
  transition: all 0.4s ease;
  position: relative;
  height: 650px; /* AUMENTADO para que los videos se vean mejor */
}

.video-item:hover {
  transform: translateY(-10px);
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.15);
}

/* Botón "Ver más" en la esquina superior derecha */
.ver-mas-btn {
  position: absolute;
  top: 15px;
  right: 15px;
  background: rgba(255, 255, 255, 0.9);
  color: #292e4b;
  border: none;
  padding: 8px 15px;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 5px;
  z-index: 20;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.ver-mas-btn:hover {
  background: white;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.ver-mas-btn i {
  font-size: 0.8rem;
  transition: transform 0.3s ease;
}

.ver-mas-btn:hover i {
  transform: translateX(3px);
}

.video-wrapper {
  position: relative;
  width: 100%;
  height: 420px; /* AUMENTADO para que los videos se vean mejor */
  overflow: hidden;
}

.video-wrapper video {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.video-item:hover .video-wrapper video {
  transform: scale(1.05);
}

.video-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s ease;
}

/* CORRECCIÓN: El overlay ahora es visible al hacer hover */
.video-item:hover .video-overlay {
  opacity: 1;
}

.play-btn {
  background: rgba(255, 255, 255, 0.9);
  border: none;
  width: 60px;
  height: 60px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
  /* Asegurar que el botón sea visible */
  z-index: 10;
}

.play-btn:hover {
  background: white;
  transform: scale(1.1);
}

.play-btn i {
  font-size: 1.5rem;
  color: #292e4b;
}

.product-info {
  padding: 20px; /* Reducido ligeramente */
  text-align: left;
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  transition: all 0.4s ease;
}

.product-info h3 {
  font-size: 1.2rem; /* Reducido ligeramente */
  margin-bottom: 10px;
  color: #333;
  font-weight: 600;
  transition: all 0.3s ease;
}

.video-item:hover .product-info h3 {
  color: #292e4b;
}

.precio {
  font-size: 1.2rem; /* Reducido ligeramente */
  font-weight: bold;
  color: #e60c0c;
  margin-bottom: 15px;
}

.product-details {
  margin-top: auto;
  opacity: 0;
  max-height: 0;
  overflow: hidden;
  transition: all 0.4s ease;
}

.tallas-selector {
  display: flex;
  align-items: center;
  gap: 10px;
  font-family: Arial, sans-serif;
  margin-top: 10px;
}

.tallas-selector label {
  font-weight: bold;
  font-size: 0.95rem;
  color: #333;
}

.talla-select {
  padding: 5px 10px;
  font-size: 0.95rem;
  border: 1px solid #ccc;
  border-radius: 4px;
  background-color: #fff;
  color: #333;
  cursor: pointer;
  outline: none;
  transition: border-color 0.2s;
}

.talla-select:focus {
  border-color: #292E4B; /* verde al enfocar */
}


.video-item:hover .product-details {
  opacity: 1;
  max-height: 200px;
}

.tallas {
  margin-bottom: 15px;
  font-size: 0.9rem; /* Reducido ligeramente */
  color: #666;
}

.talla {
  display: inline-block;
  margin-right: 8px; /* Reducido ligeramente */
  padding: 5px 10px; /* Reducido ligeramente */
  background: #f5f5f5;
  border-radius: 4px;
  font-size: 0.85rem; /* Reducido ligeramente */
  transition: all 0.2s ease;
}

.talla:hover {
  background: #292e4b;
  color: white;
}

.btn-agregar {
  width: 100%;
  padding: 12px; /* Reducido ligeramente */
  background: #292e4b;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;
  font-size: 0.9rem; /* Reducido ligeramente */
  transition: all 0.3s ease;
  letter-spacing: 0.5px;
}

.btn-agregar:hover {
  background: #1a1e33;
  transform: translateY(-2px);
}

/* Flechas del carrusel de videos */
.video-carousel-container .arrow {
  position: static;
  transform: none;
  background: rgba(41, 46, 75, 0.8);
  color: #fff;
  border: none;
  font-size: 1.8rem;
  padding: 12px 16px;
  cursor: pointer;
  border-radius: 50%;
  z-index: 10;
  transition: background 0.3s;
  margin: 0 15px;
  flex-shrink: 0; /* Evita que las flechas se reduzcan */
}

.video-carousel-container .arrow:hover {
  background: rgba(41, 46, 75, 1);
}

/* 🔹 Responsivo para la sección de videos */
@media (max-width: 1400px) {
  .video-item {
    flex: 0 0 calc(25% - 12px); /* 4 elementos en pantallas grandes */
    height: 620px; /* Ajustado para pantallas más pequeñas */
  }
  
  .video-wrapper {
    height: 380px;
  }
}

@media (max-width: 1100px) {
  .video-item {
    flex: 0 0 calc(33.333% - 12px); /* 3 elementos en tablets grandes */
    height: 600px;
  }
  
  .video-wrapper {
    height: 360px;
  }
  
  .video-carousel-container .arrow {
    font-size: 1.5rem;
    padding: 10px 14px;
  }
}

@media (max-width: 768px) {
  .video-item {
    flex: 0 0 calc(50% - 10px); /* 2 elementos en tablets pequeñas */
    height: 580px;
  }
  
  .video-wrapper {
    height: 340px;
  }
  
  .video-carousel-container .arrow {
    font-size: 1.2rem;
    padding: 8px 12px;
    margin: 0 10px;
  }
  
  .novedades h2 {
    font-size: 2.2rem;
  }
}

@media (max-width: 480px) {
  .video-carousel-container {
    padding: 0 10px;
  }
  
  .video-carousel {
    gap: 10px;
  }
  
  .video-item {
    flex: 0 0 100%; /* 1 elemento en móviles */
    height: 550px;
  }
  
  .video-wrapper {
    height: 320px;
  }
  
  .product-info {
    padding: 15px;
  }
  
  .ver-mas-btn {
    top: 10px;
    right: 10px;
    padding: 6px 12px;
    font-size: 0.8rem;
  }
}

/* ------------------------- SECCIÓN 4 ---------------------------- */
/* 🎯 CONTENEDOR PRINCIPAL DEL CARRUSEL */
.jeans-carousel-container {
  display: grid;
  grid-template-columns: 1fr 1.1fr 0.7fr; /* 🔹 Tercera columna más pegada al centro */
  min-height: 100vh; /* 🔹 Sección más alta */
  width: 100%;
  background: #fff;
  gap: 30px; /* 🔹 Un poco menos de separación */
  padding: 20px;
  position: relative;
  box-sizing: border-box; /* 🔹 Incluye padding en el cálculo del ancho */
}

/* 🟦 Columna izquierda */
.jeans-left {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  padding: 0 40px;
  background: #fff;
  gap: 30px;
}

/* 🖤 Caja negra */
.jeans-box {
  background: #292E4B;
  color: #fff;
  padding: 40px 60px;
  width: 120%;
  max-width: 1000px;
  transform: translateX(-10%);
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.35);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  text-align: left;
}

.jeans-box h2 {
  font-size: 2.4rem;
  font-weight: 700;
  margin: 0;
  margin-left: 20px;
}

/* 🔹 Subtítulo */
.jeans-extra {
  width: 100%;
  padding-left: 20px;
}

.jeans-extra p {
  font-size: 1.05rem;
  color: #333;
  margin-bottom: 15px;
  line-height: 1.5;
}

/* 🔹 Línea divisoria */
.divider {
  width: 80%;
  border: none;
  border-top: 1px solid #ddd;
  margin: 20px 0;
}

/* 🔹 Botones de navegación */
.nav-buttons {
  display: flex;
  gap: 15px;
}

.nav-btn {
  width: 45px;
  height: 45px;
  border: 1px solid #333;
  border-radius: 50%;
  background: transparent;
  color: #333;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 1.2rem;
}

.nav-btn:hover {
  background: #000;
  color: #fff;
}

/* 🟩 Columna central (video) */
.jeans-center {
  position: relative;
  overflow: hidden;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 0; /* 🔹 Sin padding para que use todo el alto */
}

.jeans-video {
  width: 100%;
  height: 95vh; /* 🔹 Video más alto */
  object-fit: cover;
  border-radius: 8px;
}

/* 🟧 Columna derecha (productos) */
.jeans-right {
  background: #fff;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  padding: 30px 10px; /* 🔹 Menos padding lateral */
  gap: 35px;
  transform: translateX(-20px); /* 🔹 Mueve la columna más hacia el centro */
}

/* Producto individual */
.product {
  display: flex;
  align-items: center; /* 🔹 Centra verticalmente imagen e info */
  gap: 12px; /* 🔹 Menos espacio entre imagen y texto */
  padding: 10px 12px;
  transition: background-color 0.3s ease;
}


.product-img {
  width: 110px;  /* antes 100px */
  height: 160px; /* antes 140px */
  object-fit: cover;
  border-radius: 6px;
  flex-shrink: 0;
}

.product-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between; /* 🔹 Reparte el contenido verticalmente */
  height: 100%; /* 🔹 Ocupa la altura de la imagen */
  gap: 6px; /* 🔹 Más compacto */
}

.product-name {
  font-size: 1rem;
  font-weight: 600;
  color: #333;
  line-height: 1.2;
  margin: 0;
}

.product-brand {
  font-size: 0.85rem;
  color: #666;
  margin: 0;
}

.product-price {
  font-size: 1rem;
  font-weight: bold;
  color: #000;
  margin: 0;
}

.product-old-price {
  font-size: 0.85rem;
  color: #999;
  text-decoration: line-through;
  margin: 0;
}

.product-sizes {
  display: flex;
  gap: 6px;
  margin: 8px 0;
  flex-wrap: wrap;
}

.size-tag {
  font-size: 0.75rem;
  border: 1px solid #ddd;
  padding: 4px 8px;
  border-radius: 3px;
  color: #666;
  background: #fff;
}

/* Botón más compacto */
.add-to-cart-btn {
  border: 1px solid #333;
  background: transparent;
  color: #333;
  padding: 8px 12px;
  font-size: 0.8rem;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.3s ease;
  align-self: flex-start;
  margin-top: 5px;
}

.add-to-cart-btn:hover {
  background: #000;
  color: #fff;
}

/* 📍 INDICADORES DEL CARRUSEL */
.carousel-indicators {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 12px;
  margin-top: 40px;
  padding: 20px 0;
}

.carousel-indicators span {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #ddd;
  cursor: pointer;
  transition: all 0.3s ease;
}

.carousel-indicators span.active {
  background: #292E4B;
  transform: scale(1.2);
}

.carousel-indicators span:hover {
  background: #666;
}

/* 📱 RESPONSIVE */

/* Tablets */
@media (max-width: 1024px) {
  .jeans-carousel-container {
    grid-template-columns: 1fr;
    grid-template-rows: auto auto auto;
    gap: 30px;
    padding: 15px;
  }
  
  .jeans-box {
    width: 100%;
    transform: none;
    padding: 30px 40px;
  }
  
  .jeans-left {
    padding: 0 20px;
  }

  .jeans-video {
    height: 60vh; /* 🔹 Ajusta el alto en tablets */
  }

  .jeans-right {
    transform: none; /* 🔹 Centrada en pantallas medianas */
  }
}

/* Móviles */
@media (max-width: 768px) {
  .jeans-carousel-container {
    gap: 25px;
    padding: 10px;
  }
  
  .jeans-box {
    padding: 25px 30px;
  }
  
  .jeans-box h2 {
    font-size: 1.8rem;
  }
  
  .jeans-right {
    gap: 25px;
    padding: 20px 10px;
  }
  
  .product {
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 15px;
  }
  
  .product-info {
    align-items: center;
  }

  .jeans-video {
    height: 50vh; /* 🔹 Ajusta el alto en móviles */
  }
}



/* -----------------------SECCION ULTIMA ----------------------- */
/* 🎯 Sección Estilo Topitop */
.estilo-topitop {
  width: 100%;
  background: #fff;
  padding: 80px 10%;
  box-sizing: border-box;
}

/* 🏷️ Encabezado */
.estilo-topitop .headerr {
  text-align: center;
  margin-bottom: 50px;
}

.estilo-topitop .header h2 {
  font-size: 2.8rem;
  font-weight: 700;
  margin-bottom: 10px;
  letter-spacing: 1px;
  color: #111;
}

.estilo-topitop .headerr .lead {
  font-size: 1.2rem;
  color: #666;
}

/* 🖼️ Galería principal */
.estilo-topitop .gallery {
  display: grid;
  grid-template-columns: 1fr 1.3fr 1fr 1fr; /* segunda columna más ancha */
  gap: 20px;
  align-items: stretch;
}

/* 🧩 Tarjetas con imágenes */
.estilo-topitop .card {
  overflow: hidden;
  border-radius: 10px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
}

.estilo-topitop .card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.4s ease;
}

/* ✨ Efecto al pasar el mouse */
.estilo-topitop .card:hover img {
  transform: scale(1.05);
}

/* 🧱 Columna apilada (arriba y abajo) */
.estilo-topitop .stacked {
  display: grid;
  grid-template-rows: 1fr 1fr;
  gap: 20px;
}

/* 📱 Responsive */
@media (max-width: 1024px) {
  .estilo-topitop .gallery {
    grid-template-columns: 1fr 1fr;
  }

  .estilo-topitop .stacked {
    grid-template-rows: 1fr 1fr;
  }
}

@media (max-width: 600px) {
  .estilo-topitop {
    padding: 50px 5%;
  }

  .estilo-topitop .gallery {
    grid-template-columns: 1fr;
  }

  .estilo-topitop .headerr h2 {
    font-size: 2rem;
  }
}


</style>