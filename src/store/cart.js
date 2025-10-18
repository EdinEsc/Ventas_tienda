// // store/cart.js
// import { reactive } from 'vue'

// // Mapeo completo de videos a imágenes
// const videoToImageMap = {
//   // Mujeres
//   '/novedades/n1.mp4': '/novedades/n1.jpg',
//   '/novedades/n2.mp4': '/novedades/n2.jpg',
//   '/novedades/n3.mp4': '/novedades/n3.jpg',
//   '/novedades/n5.mp4': '/novedades/n5.jpg',
//   '/novedades/n6.mp4': '/novedades/n6.jpg',
//   '/novedades/n7.mp4': '/novedades/n7.jpg',
//   '/novedades/n8.mp4': '/novedades/n8.jpg',
  
//   // Hombres
//   '/novedades/H1.mp4': '/novedades/H1.jpg',
//   '/novedades/H2.mp4': '/novedades/H2.jpg',
//   '/novedades/H3.mp4': '/novedades/H3.jpg',
//   '/novedades/H4.mp4': '/novedades/H4.jpg',
//   '/novedades/H5.mp4': '/novedades/H5.jpg',
//   '/novedades/H6.mp4': '/novedades/H6.jpg',
//   '/novedades/H7.mp4': '/novedades/H7.jpg',
  
//   // Niños
//   '/novedades/NI1.mp4': '/novedades/NI1.jpg',
//   '/novedades/NI2.mp4': '/novedades/NI2.jpg',
//   '/novedades/NI3.mp4': '/novedades/NI3.jpg',
//   '/novedades/NI4.mp4': '/novedades/NI4.jpg',
//   '/novedades/NI5.mp4': '/novedades/NI5.jpg',
//   '/novedades/NI6.mp4': '/novedades/NI6.jpg',
//   '/novedades/NI7.mp4': '/novedades/NI7.jpg',
// }

// export const cartStore = reactive({
//   items: [],
  
//   getImageForProduct(product) {
//     // Si el producto ya tiene una imagen válida, usarla
//     if (product.image && !product.image.includes('.mp4')) {
//       return product.image;
//     }
    
//     // Si tiene src (video), mapear a imagen
//     if (product.src && videoToImageMap[product.src]) {
//       return videoToImageMap[product.src];
//     }
    
//     // Para productos de la sección jeans que ya tienen imagen
//     if (product.image && product.image.includes('cuartasec')) {
//       return product.image;
//     }
    
//     // Fallback
//     return '/placeholder.jpg';
//   },
  
//   addItem(product) {
//     const existingItem = this.items.find(item => 
//       item.nombre === product.nombre && item.talla === product.talla
//     );
    
//     if (existingItem) {
//       existingItem.cantidad += product.cantidad || 1;
//     } else {
//       const newItem = {
//         ...product,
//         id: Date.now() + Math.random(),
//         imagen: this.getImageForProduct(product),
//         cantidad: product.cantidad || 1,
//         talla: product.talla || 'S'
//       };
//       this.items.push(newItem);
//     }
//   },
  
//   removeItem(itemId) {
//     this.items = this.items.filter(item => item.id !== itemId);
//   },
  
//   updateQuantity(itemId, newQuantity) {
//     const item = this.items.find(item => item.id === itemId);
//     if (item) {
//       if (newQuantity > 0) {
//         item.cantidad = newQuantity;
//       } else {
//         this.removeItem(itemId);
//       }
//     }
//   },
  
//   get totalItems() {
//     return this.items.reduce((total, item) => total + item.cantidad, 0);
//   },
  
//   get totalPrice() {
//     return this.items.reduce((total, item) => {
//       const priceString = item.precio.replace('S/', '').replace(',', '').trim();
//       const price = parseFloat(priceString) || 0;
//       return total + (price * item.cantidad);
//     }, 0);
//   },
  
//   clearCart() {
//     this.items = [];
//   }
// });



// store/cart.js
import { reactive } from 'vue'

// Mapeo completo de videos a imágenes
const videoToImageMap = {
  // Mujeres
  '/novedades/n1.mp4': '/novedades/n1.jpg',
  '/novedades/n2.mp4': '/novedades/n2.jpg',
  '/novedades/n3.mp4': '/novedades/n3.jpg',
  '/novedades/n5.mp4': '/novedades/n5.jpg',
  '/novedades/n6.mp4': '/novedades/n6.jpg',
  '/novedades/n7.mp4': '/novedades/n7.jpg',
  '/novedades/n8.mp4': '/novedades/n8.jpg',
  
  // Hombres
  '/novedades/H1.mp4': '/novedades/H1.jpg',
  '/novedades/H2.mp4': '/novedades/H2.jpg',
  '/novedades/H3.mp4': '/novedades/H3.jpg',
  '/novedades/H4.mp4': '/novedades/H4.jpg',
  '/novedades/H5.mp4': '/novedades/H5.jpg',
  '/novedades/H6.mp4': '/novedades/H6.jpg',
  '/novedades/H7.mp4': '/novedades/H7.jpg',
  
  // Niños
  '/novedades/NI1.mp4': '/novedades/NI1.jpg',
  '/novedades/NI2.mp4': '/novedades/NI2.jpg',
  '/novedades/NI3.mp4': '/novedades/NI3.jpg',
  '/novedades/NI4.mp4': '/novedades/NI4.jpg',
  '/novedades/NI5.mp4': '/novedades/NI5.jpg',
  '/novedades/NI6.mp4': '/novedades/NI6.jpg',
  '/novedades/NI7.mp4': '/novedades/NI7.jpg',
}

// Función para normalizar precios
function normalizePrice(price) {
  if (price === undefined || price === null) return 0;
  
  if (typeof price === 'number') return price;
  
  if (typeof price === 'string') {
    // Remover 'S/', comas y espacios
    const cleanPrice = price.replace(/S\/|,/g, '').trim();
    const parsed = parseFloat(cleanPrice);
    return isNaN(parsed) ? 0 : parsed;
  }
  
  return 0;
}

export const cartStore = reactive({
  items: [],
  
  getImageForProduct(product) {
    // Si el producto ya tiene una imagen válida, usarla
    if (product.image && !product.image.includes('.mp4')) {
      return product.image;
    }
    
    // Si tiene src (video), mapear a imagen
    if (product.src && videoToImageMap[product.src]) {
      return videoToImageMap[product.src];
    }
    
    // Para productos de la sección jeans que ya tienen imagen
    if (product.image && product.image.includes('cuartasec')) {
      return product.image;
    }
    
    // Fallback
    return '/placeholder.jpg';
  },
  
  addItem(product) {
    const existingItem = this.items.find(item => 
      item.nombre === product.nombre && item.talla === product.talla
    );
    
    if (existingItem) {
      existingItem.cantidad += product.cantidad || 1;
    } else {
      const newItem = {
        ...product,
        id: Date.now() + Math.random(),
        imagen: this.getImageForProduct(product),
        cantidad: product.cantidad || 1,
        talla: product.talla || 'S',
        // Normalizar el precio al agregar
        precio: normalizePrice(product.precio)
      };
      this.items.push(newItem);
    }
  },
  
  removeItem(itemId) {
    this.items = this.items.filter(item => item.id !== itemId);
  },
  
  updateQuantity(itemId, newQuantity) {
    const item = this.items.find(item => item.id === itemId);
    if (item) {
      if (newQuantity > 0) {
        item.cantidad = newQuantity;
      } else {
        this.removeItem(itemId);
      }
    }
  },
  
  get totalItems() {
    return this.items.reduce((total, item) => total + item.cantidad, 0);
  },
  
  get totalPrice() {
    return this.items.reduce((total, item) => {
      const price = normalizePrice(item.precio);
      return total + (price * item.cantidad);
    }, 0);
  },
  
  clearCart() {
    this.items = [];
  }
});