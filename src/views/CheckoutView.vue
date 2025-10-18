<template>
  <div class="checkout-container">
    <div class="checkout-header">
      <h1>Finalizar Compra</h1>
      <div class="progress-steps">
        <div class="step" :class="{ active: currentStep === 1, completed: currentStep > 1 }">
          <span class="step-number">1</span>
          <span class="step-label">Datos Personales</span>
        </div>
        <div class="step" :class="{ active: currentStep === 2, completed: currentStep > 2 }">
          <span class="step-number">2</span>
          <span class="step-label">Tipo de Entrega</span>
        </div>
        <div class="step" :class="{ active: currentStep === 3, completed: currentStep > 3 }">
          <span class="step-number">3</span>
          <span class="step-label">Método de Pago</span>
        </div>
      </div>
    </div>

    <div class="checkout-content">
      <div class="form-section">
        <!-- Paso 1: Datos Personales -->
        <div v-if="currentStep === 1" class="step-content">
          <h2>Datos Personales</h2>
          
          <div class="email-section">
            <div class="form-group">
              <label for="email">Correo Electrónico *</label>
              <input 
                type="email" 
                id="email" 
                v-model="formData.email" 
                placeholder="ejemplo@correo.com"
                required
                class="form-input"
              >
            </div>
            <button 
              class="btn-continue" 
              @click="verifyEmail"
              :disabled="!formData.email"
            >
              Continuar
            </button>
          </div>

          <div v-if="showPersonalData" class="personal-data">
            <div class="form-row">
              <div class="form-group">
                <label for="nombre">Nombres *</label>
                <input 
                  type="text" 
                  id="nombre" 
                  v-model="formData.nombre" 
                  required
                  class="form-input"
                >
              </div>
              <div class="form-group">
                <label for="apellido">Apellidos *</label>
                <input 
                  type="text" 
                  id="apellido" 
                  v-model="formData.apellido" 
                  required
                  class="form-input"
                >
              </div>
            </div>

            <div class="form-row">
              <div class="form-group">
                <label for="telefono">Teléfono *</label>
                <input 
                  type="tel" 
                  id="telefono" 
                  v-model="formData.telefono" 
                  placeholder="+51 XXX XXX XXX"
                  required
                  class="form-input"
                >
              </div>
              <div class="form-group">
                <label for="tipoDocumento">Tipo de Documento *</label>
                <select id="tipoDocumento" v-model="formData.tipoDocumento" required class="form-input">
                  <option value="">Seleccionar</option>
                  <option value="dni">DNI</option>
                  <option value="ce">Carnet de Extranjería</option>
                </select>
              </div>
            </div>

            <div class="form-group">
              <label for="numeroDocumento">Número de Documento *</label>
              <input 
                type="text" 
                id="numeroDocumento" 
                v-model="formData.numeroDocumento" 
                required
                class="form-input"
              >
            </div>

            <div class="terms-section">
              <label class="checkbox-label">
                <input type="checkbox" v-model="formData.aceptoTerminos" required>
                <span class="checkmark"></span>
                Acepto los Términos y Condiciones
              </label>
            </div>

            <button class="btn-next" @click="nextStep" :disabled="!isStep1Valid">
              Continuar al Siguiente Paso
            </button>
          </div>
        </div>

        <!-- Paso 2: Tipo de Entrega -->
        <div v-if="currentStep === 2" class="step-content">
          <h2>Tipo de Entrega</h2>
          
          <div class="delivery-options">
            <div 
              class="delivery-option" 
              :class="{ selected: formData.tipoEntrega === 'domicilio' }"
              @click="formData.tipoEntrega = 'domicilio'"
            >
              <div class="option-header">
                <span class="radio"></span>
                <h3>Envío a Domicilio</h3>
              </div>
              <p>Recibe tu pedido en la comodidad de tu hogar</p>
            </div>

            <div 
              class="delivery-option" 
              :class="{ selected: formData.tipoEntrega === 'tienda' }"
              @click="formData.tipoEntrega = 'tienda'"
            >
              <div class="option-header">
                <span class="radio"></span>
                <h3>Recojo en Tienda</h3>
              </div>
              <p>Retira tu pedido en nuestra tienda física</p>
            </div>
          </div>

          <!-- Formulario para envío a domicilio -->
          <div v-if="formData.tipoEntrega === 'domicilio'" class="address-form">
            <h3>Dirección de Envío</h3>
            <div class="form-row">
              <div class="form-group">
                <label for="departamento">Departamento *</label>
                <select id="departamento" v-model="formData.departamento" required class="form-input">
                  <option value="">Seleccionar</option>
                  <option value="lima">Lima</option>
                  <option value="arequipa">Arequipa</option>
                  <option value="cuzco">Cuzco</option>
                  <option value="trujillo">Trujillo</option>
                </select>
              </div>
              <div class="form-group">
                <label for="provincia">Provincia *</label>
                <select id="provincia" v-model="formData.provincia" required class="form-input">
                  <option value="">Seleccionar</option>
                  <option value="lima">Lima</option>
                  <option value="callao">Callao</option>
                </select>
              </div>
            </div>
            <div class="form-group">
              <label for="distrito">Distrito *</label>
              <select id="distrito" v-model="formData.distrito" required class="form-input">
                <option value="">Seleccionar</option>
                <option value="miraflores">Miraflores</option>
                <option value="sanisidro">San Isidro</option>
                <option value="barranco">Barranco</option>
                <option value="surco">Santiago de Surco</option>
              </select>
            </div>
            <div class="form-group">
              <label for="direccion">Dirección Completa *</label>
              <textarea 
                id="direccion" 
                v-model="formData.direccion" 
                placeholder="Av. Principal #123, Urbanización, Referencia..."
                required
                class="form-input"
              ></textarea>
            </div>
          </div>

          <!-- Mapa para recojo en tienda -->
          <div v-if="formData.tipoEntrega === 'tienda'" class="store-pickup">
            <h3>Ubicación de Nuestra Tienda</h3>
            <div class="map-container">
              <div class="map-placeholder">
                <div class="map-info">
                  <h4>Tienda Principal</h4>
                  <p>Av. Principal 123, Miraflores</p>
                  <p>Lima, Perú</p>
                  <p>Horario: Lunes a Sábado 9:00 AM - 8:00 PM</p>
                  <p>Teléfono: (01) 123-4567</p>
                </div>
                <div class="google-map">
                  <img src="/placeholder-map.jpg" alt="Ubicación de la tienda">
                </div>
              </div>
            </div>
          </div>

          <div class="step-buttons">
            <button class="btn-back" @click="prevStep">Atrás</button>
            <button class="btn-next" @click="nextStep" :disabled="!isStep2Valid">
              Continuar al Pago
            </button>
          </div>
        </div>

        <!-- Paso 3: Método de Pago -->
        <div v-if="currentStep === 3" class="step-content">
          <h2>Método de Pago</h2>
          
          <div class="payment-options">
            <div 
              class="payment-option" 
              :class="{ selected: formData.metodoPago === 'tarjeta' }"
              @click="formData.metodoPago = 'tarjeta'"
            >
              <div class="option-header">
                <span class="radio"></span>
                <h3>Tarjeta de Crédito/Débito</h3>
              </div>
              <div class="payment-icons">
                <span>VISA</span>
                <span>MasterCard</span>
                <span>American Express</span>
              </div>
            </div>

            <div 
              class="payment-option" 
              :class="{ selected: formData.metodoPago === 'yape' }"
              @click="formData.metodoPago = 'yape'"
            >
              <div class="option-header">
                <span class="radio"></span>
                <h3>Yape</h3>
              </div>
              <p>Paga rápido y seguro con Yape</p>
            </div>

            <div 
              class="payment-option" 
              :class="{ selected: formData.metodoPago === 'efectivo' }"
              @click="formData.metodoPago = 'efectivo'"
            >
              <div class="option-header">
                <span class="radio"></span>
                <h3>Pago Efectivo</h3>
              </div>
              <p>Paga en agentes autorizados o banca por internet</p>
            </div>
          </div>

          <!-- Formulario para Yape -->
          <div v-if="formData.metodoPago === 'yape'" class="yape-form">
            <div class="yape-instructions">
              <div class="instruction-header">
                <i class="fas fa-mobile-alt"></i>
                <h4>Instrucciones para pagar con Yape</h4>
              </div>
              <ol class="steps-list">
                <li>Abre la aplicación Yape en tu celular</li>
                <li>Ingresa el número de celular: <strong>999 888 777</strong></li>
                <li>Ingresa el monto exacto: <strong>S/ {{ totalFinal.toFixed(2) }}</strong></li>
                <li>Ingresa el código de confirmación que recibirás</li>
              </ol>
            </div>
            
            <div class="form-group">
              <label for="yapePhone">Número de Celular *</label>
              <input 
                type="tel" 
                id="yapePhone" 
                v-model="formData.yapePhone" 
                placeholder="+51 999 888 777"
                required
                class="form-input"
              >
            </div>
            <div class="form-group">
              <label for="yapeCode">Código de Confirmación *</label>
              <input 
                type="text" 
                id="yapeCode" 
                v-model="formData.yapeCode" 
                placeholder="Ingresa el código de 6 dígitos"
                required
                class="form-input"
              >
              <small class="help-text">Te enviaremos un código de 6 dígitos para confirmar tu pago</small>
            </div>
          </div>

          <!-- Formulario para Pago Efectivo -->
          <div v-if="formData.metodoPago === 'efectivo'" class="efectivo-form">
            <div class="efectivo-instructions">
              <div class="instruction-header">
                <i class="fas fa-money-bill-wave"></i>
                <h4>Instrucciones para Pago Efectivo</h4>
              </div>
              <div class="payment-locations">
                <div class="location-option">
                  <i class="fas fa-store"></i>
                  <div>
                    <h5>Agentes Autorizados</h5>
                    <p>BCP, Interbank, BBVA, Scotiabank</p>
                  </div>
                </div>
                <div class="location-option">
                  <i class="fas fa-laptop"></i>
                  <div>
                    <h5>Banca por Internet</h5>
                    <p>Desde la app de tu banco</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div class="form-group">
              <label for="efectivoCode">Código de Pago *</label>
              <div class="code-input-group">
                <input 
                  type="text" 
                  id="efectivoCode" 
                  v-model="formData.efectivoCode" 
                  placeholder="Código de 12 dígitos"
                  required
                  class="form-input"
                >
                <button class="btn-generate-code" @click="generatePaymentCode">
                  Generar Código
                </button>
              </div>
              <small class="help-text">Genera tu código de pago único para realizar el pago</small>
            </div>
            
            <div v-if="formData.efectivoCode" class="payment-details">
              <div class="payment-detail">
                <span>Monto a pagar:</span>
                <strong>S/ {{ totalFinal.toFixed(2) }}</strong>
              </div>
              <div class="payment-detail">
                <span>Código generado:</span>
                <strong>{{ formData.efectivoCode }}</strong>
              </div>
              <div class="payment-detail">
                <span>Válido hasta:</span>
                <strong>{{ paymentExpiry }}</strong>
              </div>
            </div>
          </div>

          <!-- Información de seguridad para tarjetas -->
          <div v-if="formData.metodoPago === 'tarjeta'" class="security-notice">
            <div class="notice-header">
              <i class="fas fa-shield-alt"></i>
              <h4>Información Importante</h4>
            </div>
            <ul>
              <li>Verifica que tu tarjeta esté activa y vigente para realizar compras online.</li>
              <li>Actívala desde el App de tu banco si es necesario.</li>
              <li>Si tu código CVV es dinámico, revisa el App de tu banco.</li>
              <li>Para mayor información comunícate con tu banco.</li>
              <li>Si tienes dificultad en tu pago con tarjeta, puedes utilizar Pago Efectivo.</li>
            </ul>
          </div>

          <!-- Formulario de tarjeta -->
          <div v-if="formData.metodoPago === 'tarjeta'" class="card-form">
            <div class="form-group">
              <label for="numeroTarjeta">Número de Tarjeta *</label>
              <input 
                type="text" 
                id="numeroTarjeta" 
                v-model="formData.numeroTarjeta" 
                placeholder="1234 5678 9012 3456"
                required
                class="form-input"
              >
            </div>
            <div class="form-row">
              <div class="form-group">
                <label for="fechaExpiracion">Fecha de Expiración *</label>
                <input 
                  type="text" 
                  id="fechaExpiracion" 
                  v-model="formData.fechaExpiracion" 
                  placeholder="MM/AA"
                  required
                  class="form-input"
                >
              </div>
              <div class="form-group">
                <label for="cvv">CVV *</label>
                <input 
                  type="text" 
                  id="cvv" 
                  v-model="formData.cvv" 
                  placeholder="123"
                  required
                  class="form-input"
                >
              </div>
            </div>
            <div class="form-group">
              <label for="nombreTitular">Nombre del Titular *</label>
              <input 
                type="text" 
                id="nombreTitular" 
                v-model="formData.nombreTitular" 
                placeholder="Como aparece en la tarjeta"
                required
                class="form-input"
              >
            </div>
          </div>

          <!-- Resumen final antes de pagar -->
          <div class="order-summary-final">
            <h3>Resumen de tu Pedido</h3>
            <div class="summary-details">
              <div class="summary-row">
                <span>Productos ({{ cartItems.length }})</span>
                <span>S/ {{ totalProductos.toFixed(2) }}</span>
              </div>
              <div class="summary-row">
                <span>Envío</span>
                <span v-if="formData.tipoEntrega === 'tienda'">Gratis</span>
                <span v-else>S/ 0.00</span>
              </div>
              <div class="summary-row total">
                <span><strong>Total</strong></span>
                <span><strong>S/ {{ totalFinal.toFixed(2) }}</strong></span>
              </div>
            </div>

            <div class="shipping-info">
              <h4>Información de Entrega</h4>
              <p><strong>{{ formData.nombre }} {{ formData.apellido }}</strong></p>
              <p>{{ formData.telefono }}</p>
              <p v-if="formData.tipoEntrega === 'domicilio'">
                {{ formData.direccion }}, {{ formData.distrito }}, {{ formData.provincia }}
              </p>
              <p v-else>Recojo en Tienda - Miraflores</p>
            </div>
          </div>

          <div class="step-buttons">
            <button class="btn-back" @click="prevStep">Atrás</button>
            <button class="btn-pay" @click="processPayment" :disabled="!isStep3Valid">
              {{ getPaymentButtonText }}
            </button>
          </div>
        </div>
      </div>

      <!-- Panel lateral con resumen del carrito -->
      <div class="order-summary">
        <h3>Tu Pedido</h3>
        <div class="cart-items-mini">
          <div v-for="item in cartItems" :key="item.id" class="cart-item-mini">
            <img :src="getItemImage(item)" :alt="item.nombre" class="item-image">
            <div class="item-details">
              <h4>{{ item.nombre }}</h4>
              <p>Talla: {{ item.talla }}</p>
              <p>Cantidad: {{ item.cantidad }}</p>
              <p class="price">S/ {{ (parseFloat(item.precio) * item.cantidad).toFixed(2) }}</p>
            </div>
          </div>
        </div>
        <div class="summary-total">
          <div class="total-row">
            <span>Subtotal:</span>
            <span>S/ {{ totalProductos.toFixed(2) }}</span>
          </div>
          <div class="total-row">
            <span>Envío:</span>
            <span v-if="formData.tipoEntrega === 'tienda'">Gratis</span>
            <span v-else>S/ 0.00</span>
          </div>
          <div class="total-row final">
            <span>Total:</span>
            <span>S/ {{ totalFinal.toFixed(2) }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal de confirmación -->
    <div v-if="showConfirmation" class="confirmation-modal">
      <div class="modal-content">
        <div class="modal-icon success">
          <i class="fas fa-check-circle"></i>
        </div>
        <h2>¡Pago Exitoso!</h2>
        <p>Tu pedido ha sido procesado correctamente.</p>
        <p>Recibirás un correo de confirmación en <strong>{{ formData.email }}</strong></p>
        <p class="order-number">Número de pedido: <strong>#{{ orderNumber }}</strong></p>
        <button class="btn-confirm" @click="confirmOrder">
          Continuar
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import { cartStore } from "../store/cart";

export default {
  name: "CheckoutView",
  data() {
    return {
      currentStep: 1,
      showPersonalData: false,
      showConfirmation: false,
      orderNumber: '',
      formData: {
        email: "",
        nombre: "",
        apellido: "",
        telefono: "",
        tipoDocumento: "",
        numeroDocumento: "",
        aceptoTerminos: false,
        tipoEntrega: "domicilio",
        departamento: "",
        provincia: "",
        distrito: "",
        direccion: "",
        metodoPago: "tarjeta",
        numeroTarjeta: "",
        fechaExpiracion: "",
        cvv: "",
        nombreTitular: "",
        yapePhone: "",
        yapeCode: "",
        efectivoCode: ""
      }
    };
  },
  computed: {
    cartItems() {
      return cartStore.items;
    },
    totalProductos() {
      return cartStore.totalPrice;
    },
    totalFinal() {
      const envio = this.formData.tipoEntrega === "tienda" ? 0 : 0;
      return this.totalProductos + envio;
    },
    isStep1Valid() {
      return (
        this.formData.email &&
        this.formData.nombre &&
        this.formData.apellido &&
        this.formData.telefono &&
        this.formData.tipoDocumento &&
        this.formData.numeroDocumento &&
        this.formData.aceptoTerminos
      );
    },
    isStep2Valid() {
      if (this.formData.tipoEntrega === "domicilio") {
        return (
          this.formData.departamento &&
          this.formData.provincia &&
          this.formData.distrito &&
          this.formData.direccion
        );
      }
      return true;
    },
    isStep3Valid() {
      if (this.formData.metodoPago === "tarjeta") {
        return (
          this.formData.numeroTarjeta &&
          this.formData.fechaExpiracion &&
          this.formData.cvv &&
          this.formData.nombreTitular
        );
      } else if (this.formData.metodoPago === "yape") {
        return (
          this.formData.yapePhone &&
          this.formData.yapeCode
        );
      } else if (this.formData.metodoPago === "efectivo") {
        return this.formData.efectivoCode;
      }
      return true;
    },
    getPaymentButtonText() {
      switch (this.formData.metodoPago) {
        case "yape":
          return "Pagar con Yape";
        case "efectivo":
          return "Generar Código de Pago";
        default:
          return "Pagar Ahora";
      }
    },
    paymentExpiry() {
      const now = new Date();
      now.setHours(now.getHours() + 24);
      return now.toLocaleDateString('es-PE', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    }
  },
  methods: {
    verifyEmail() {
      if (this.formData.email) {
        this.showPersonalData = true;
      }
    },
    nextStep() {
      if (this.currentStep < 3) {
        this.currentStep++;
      }
    },
    prevStep() {
      if (this.currentStep > 1) {
        this.currentStep--;
      }
    },
    generatePaymentCode() {
      // Generar código aleatorio de 12 dígitos
      const code = Array.from({length: 12}, () => 
        Math.floor(Math.random() * 10)
      ).join('');
      this.formData.efectivoCode = code;
    },
    processPayment() {
      // Generar número de pedido
      this.orderNumber = 'ORD' + Date.now().toString().slice(-8);
      
      // Mostrar modal de confirmación
      this.showConfirmation = true;
    },
    confirmOrder() {
      // Limpiar carrito y redirigir
      cartStore.clearCart();
      this.$router.push("/");
    },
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
    }
  }
};
</script>

<style scoped>
.checkout-container {
  max-width: 1200px;
  margin: 100px auto 50px;
  padding: 0 20px;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.checkout-header {
  text-align: center;
  margin-bottom: 40px;
}

.checkout-header h1 {
  color: #292E4B;
  margin-bottom: 30px;
  font-size: 2.2rem;
  font-weight: 700;
}

.progress-steps {
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 40px;
  position: relative;
}

.step {
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  flex: 1;
  max-width: 200px;
}

.step:not(:last-child)::after {
  content: '';
  position: absolute;
  top: 20px;
  right: -50%;
  width: 100%;
  height: 2px;
  background: #e0e0e0;
  z-index: 1;
  transition: all 0.3s ease;
}

.step.completed:not(:last-child)::after {
  background: linear-gradient(90deg, #49b566, #2ecc71);
}

.step-number {
  width: 45px;
  height: 45px;
  border-radius: 50%;
  background: #e0e0e0;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 10px;
  font-weight: bold;
  z-index: 2;
  position: relative;
  transition: all 0.3s ease;
  font-size: 1.1rem;
  box-shadow: 0 2px 5px rgba(0,0,0,0.1);
}

.step.active .step-number {
  background: linear-gradient(135deg, #292E4B, #3a4166);
  transform: scale(1.1);
  box-shadow: 0 4px 10px rgba(41, 46, 75, 0.3);
}

.step.completed .step-number {
  background: linear-gradient(135deg, #49b566, #2ecc71);
  box-shadow: 0 4px 10px rgba(73, 181, 102, 0.3);
}

.step-label {
  font-size: 0.9rem;
  color: #666;
  text-align: center;
  font-weight: 500;
  transition: all 0.3s ease;
}

.step.active .step-label {
  color: #292E4B;
  font-weight: 600;
  transform: translateY(2px);
}

.checkout-content {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 40px;
}

.form-section {
  background: white;
  border-radius: 15px;
  padding: 40px;
  box-shadow: 0 8px 25px rgba(0,0,0,0.1);
  border: 1px solid #f0f0f0;
}

.step-content h2 {
  color: #292E4B;
  margin-bottom: 25px;
  font-size: 1.5rem;
  font-weight: 600;
  border-bottom: 2px solid #f0f0f0;
  padding-bottom: 15px;
}

.form-group {
  margin-bottom: 25px;
  position: relative;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

label {
  display: block;
  margin-bottom: 8px;
  font-weight: 600;
  color: #333;
  font-size: 0.95rem;
}

.form-input {
  width: 100%;
  padding: 14px 16px;
  border: 2px solid #e8e8e8;
  border-radius: 8px;
  font-size: 1rem;
  transition: all 0.3s ease;
  background: #fafafa;
  color: #000;
}

.form-input:focus {
  outline: none;
  border-color: #49b566;
  background: white;
  box-shadow: 0 0 0 3px rgba(73, 181, 102, 0.1);
  transform: translateY(-1px);
}

.form-input:hover {
  border-color: #d0d0d0;
}

.email-section {
  border-bottom: 1px solid #eee;
  padding-bottom: 25px;
  margin-bottom: 25px;
}

.btn-continue, .btn-next, .btn-pay, .btn-generate-code {
  background: linear-gradient(135deg, #49b566, #2ecc71);
  color: white;
  border: none;
  padding: 14px 30px;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-top: 10px;
  box-shadow: 0 4px 15px rgba(73, 181, 102, 0.3);
}

.btn-continue:hover, .btn-next:hover, .btn-pay:hover, .btn-generate-code:hover {
  background: linear-gradient(135deg, #3fa55a, #27ae60);
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(73, 181, 102, 0.4);
}

.btn-continue:disabled, .btn-next:disabled, .btn-pay:disabled {
  background: #ccc;
  cursor: not-allowed;
  transform: none;
  box-shadow: none;
}

.personal-data {
  margin-top: 20px;
  animation: fadeIn 0.5s ease;
}

.terms-section {
  margin: 25px 0;
  padding: 20px;
  background: #f9f9f9;
  border-radius: 8px;
  border-left: 4px solid #49b566;
}

.checkbox-label {
  display: flex;
  align-items: center;
  cursor: pointer;
  font-weight: normal;
  font-size: 0.95rem;
}

.checkbox-label input {
  width: auto;
  margin-right: 12px;
  transform: scale(1.2);
}

.delivery-options, .payment-options {
  display: grid;
  gap: 20px;
  margin-bottom: 25px;
}

.delivery-option, .payment-option {
  border: 2px solid #e8e8e8;
  border-radius: 12px;
  padding: 25px;
  cursor: pointer;
  transition: all 0.3s ease;
  background: white;
  position: relative;
  overflow: hidden;
}

.delivery-option:hover, .payment-option:hover {
  border-color: #49b566;
  transform: translateY(-3px);
  box-shadow: 0 8px 20px rgba(0,0,0,0.1);
}

.delivery-option.selected, .payment-option.selected {
  border-color: #49b566;
  background: linear-gradient(135deg, #f8fff9, #e8f5e9);
  box-shadow: 0 8px 25px rgba(73, 181, 102, 0.2);
}

.option-header {
  display: flex;
  align-items: center;
  margin-bottom: 10px;
}

.radio {
  width: 22px;
  height: 22px;
  border: 2px solid #ddd;
  border-radius: 50%;
  margin-right: 15px;
  position: relative;
  transition: all 0.3s ease;
}

.delivery-option.selected .radio::after,
.payment-option.selected .radio::after {
  content: '';
  width: 12px;
  height: 12px;
  background: #49b566;
  border-radius: 50%;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

.payment-icons {
  display: flex;
  gap: 10px;
  margin-top: 10px;
}

.payment-icons span {
  background: linear-gradient(135deg, #f5f5f5, #e8e8e8);
  padding: 6px 12px;
  border-radius: 6px;
  font-size: 0.8rem;
  font-weight: bold;
  color: #555;
}

.security-notice {
  background: linear-gradient(135deg, #fff3cd, #ffeaa7);
  border: 1px solid #ffeaa7;
  border-radius: 10px;
  padding: 25px;
  margin: 25px 0;
  border-left: 5px solid #856404;
}

.notice-header {
  display: flex;
  align-items: center;
  margin-bottom: 15px;
}

.notice-header i {
  color: #856404;
  margin-right: 12px;
  font-size: 1.4rem;
}

.notice-header h4 {
  color: #856404;
  margin: 0;
  font-weight: 600;
}

.security-notice ul {
  margin: 0;
  padding-left: 20px;
}

.security-notice li {
  color: #856404;
  margin-bottom: 8px;
  line-height: 1.5;
}

/* Estilos para Yape */
.yape-form {
  background: linear-gradient(135deg, #f8fff9, #f0f9ff);
  border-radius: 12px;
  padding: 25px;
  margin: 20px 0;
  border: 1px solid #e1f5e1;
}

.yape-instructions {
  margin-bottom: 25px;
}

.instruction-header {
  display: flex;
  align-items: center;
  margin-bottom: 15px;
}

.instruction-header i {
  color: #49b566;
  margin-right: 12px;
  font-size: 1.4rem;
}

.instruction-header h4 {
  color: #292E4B;
  margin: 0;
  font-weight: 600;
}

.steps-list {
  margin: 0;
  padding-left: 20px;
}

.steps-list li {
  margin-bottom: 8px;
  color: #555;
  line-height: 1.5;
}

.help-text {
  color: #666;
  font-size: 0.85rem;
  margin-top: 5px;
  display: block;
}

/* Estilos para Pago Efectivo */
.efectivo-form {
  background: linear-gradient(135deg, #fff9f0, #fff5e6);
  border-radius: 12px;
  padding: 25px;
  margin: 20px 0;
  border: 1px solid #ffe8cc;
}

.payment-locations {
  display: grid;
  gap: 15px;
  margin: 20px 0;
}

.location-option {
  display: flex;
  align-items: center;
  padding: 15px;
  background: white;
  border-radius: 8px;
  border: 1px solid #e8e8e8;
}

.location-option i {
  color: #49b566;
  margin-right: 15px;
  font-size: 1.3rem;
}

.location-option h5 {
  margin: 0 0 5px 0;
  color: #292E4B;
  font-weight: 600;
}

.location-option p {
  margin: 0;
  color: #666;
  font-size: 0.9rem;
}

.code-input-group {
  display: flex;
  gap: 10px;
}

.btn-generate-code {
  white-space: nowrap;
  padding: 14px 20px;
  margin-top: 0;
}

.payment-details {
  background: white;
  border-radius: 8px;
  padding: 20px;
  margin-top: 20px;
  border: 1px solid #e8e8e8;
}

.payment-detail {
  display: flex;
  justify-content: space-between;
  margin-bottom: 10px;
  padding-bottom: 10px;
  border-bottom: 1px solid #f0f0f0;
}

.payment-detail:last-child {
  margin-bottom: 0;
  padding-bottom: 0;
  border-bottom: none;
}

/* Modal de confirmación */
.confirmation-modal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0,0,0,0.7);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
  animation: fadeIn 0.3s ease;
}

.modal-content {
  background: white;
  border-radius: 20px;
  padding: 40px;
  text-align: center;
  max-width: 450px;
  width: 90%;
  animation: slideUp 0.4s ease;
  box-shadow: 0 20px 50px rgba(0,0,0,0.3);
}

.modal-icon {
  font-size: 4rem;
  margin-bottom: 20px;
}

.modal-icon.success {
  color: #49b566;
}

.modal-content h2 {
  color: #292E4B;
  margin-bottom: 15px;
  font-size: 1.8rem;
  font-weight: 700;
}

.modal-content p {
  color: #666;
  margin-bottom: 10px;
  line-height: 1.6;
}

.order-number {
  background: #f8fff9;
  padding: 15px;
  border-radius: 8px;
  margin: 20px 0;
  border: 1px solid #e1f5e1;
}

.btn-confirm {
  background: linear-gradient(135deg, #292E4B, #3a4166);
  color: white;
  border: none;
  padding: 14px 40px;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-top: 20px;
  box-shadow: 0 4px 15px rgba(41, 46, 75, 0.3);
}

.btn-confirm:hover {
  background: linear-gradient(135deg, #3a4166, #4a5280);
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(41, 46, 75, 0.4);
}

/* Resto de estilos existentes mejorados */
.map-container {
  margin-top: 20px;
}

.map-placeholder {
  border: 1px solid #e8e8e8;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
}

.map-info {
  padding: 25px;
  background: linear-gradient(135deg, #f8f9fa, #e9ecef);
}

.google-map img {
  width: 100%;
  height: 200px;
  object-fit: cover;
}

.step-buttons {
  display: flex;
  justify-content: space-between;
  margin-top: 40px;
  padding-top: 25px;
  border-top: 1px solid #e8e8e8;
}

.btn-back {
  background: #6c757d;
  color: white;
  border: none;
  padding: 14px 25px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-weight: 600;
}

.btn-back:hover {
  background: #5a6268;
  transform: translateY(-2px);
  box-shadow: 0 4px 15px rgba(108, 117, 125, 0.3);
}

.order-summary {
  background: white;
  border-radius: 15px;
  padding: 30px;
  box-shadow: 0 8px 25px rgba(0,0,0,0.1);
  height: fit-content;
  position: sticky;
  top: 100px;
  border: 1px solid #f0f0f0;
}

.order-summary h3 {
  color: #292E4B;
  margin-bottom: 20px;
  font-size: 1.3rem;
  font-weight: 600;
  border-bottom: 2px solid #f0f0f0;
  padding-bottom: 15px;
}

.cart-items-mini {
  max-height: 400px;
  overflow-y: auto;
  margin-bottom: 25px;
}

.cart-item-mini {
  display: flex;
  gap: 15px;
  margin-bottom: 20px;
  padding-bottom: 20px;
  border-bottom: 1px solid #eee;
  transition: all 0.3s ease;
}

.cart-item-mini:hover {
  transform: translateX(5px);
}

.cart-item-mini:last-child {
  border-bottom: none;
  margin-bottom: 0;
  padding-bottom: 0;
}

.item-image {
  width: 70px;
  height: 70px;
  object-fit: cover;
  border-radius: 8px;
  flex-shrink: 0;
  border: 1px solid #e8e8e8;
}

.item-details h4 {
  margin: 0 0 8px 0;
  font-size: 0.95rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  color: #292E4B;
  font-weight: 600;
}

.item-details p {
  margin: 4px 0;
  font-size: 0.85rem;
  color: #666;
}

.item-details .price {
  font-weight: bold;
  color: rgb(236, 17, 17);
  font-size: 0.95rem;
}

.summary-total {
  border-top: 2px solid #eee;
  padding-top: 20px;
}

.total-row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 12px;
  padding: 8px 0;
}

.total-row.final {
  font-size: 1.2rem;
  font-weight: bold;
  color: #292E4B;
  border-top: 1px solid #eee;
  padding-top: 15px;
  margin-top: 10px;
}

.order-summary-final {
  background: linear-gradient(135deg, #f8f9fa, #e9ecef);
  border-radius: 12px;
  padding: 25px;
  margin: 25px 0;
  border: 1px solid #e8e8e8;
}

.summary-details {
  margin-bottom: 25px;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 12px;
  padding: 10px 0;
  border-bottom: 1px solid #eee;
}

.summary-row.total {
  border-top: 2px solid #ddd;
  padding-top: 15px;
  font-size: 1.2rem;
  border-bottom: none;
}

.shipping-info {
  border-top: 1px solid #ddd;
  padding-top: 20px;
}

.shipping-info h4 {
  margin-bottom: 15px;
  color: #292E4B;
  font-weight: 600;
}

.shipping-info p {
  margin: 8px 0;
  color: #666;
  line-height: 1.5;
}

/* Animaciones */
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes slideUp {
  from { 
    opacity: 0;
    transform: translateY(30px);
  }
  to { 
    opacity: 1;
    transform: translateY(0);
  }
}

/* Responsive */
@media (max-width: 768px) {
  .checkout-content {
    grid-template-columns: 1fr;
  }
  
  .progress-steps {
    flex-direction: column;
    gap: 25px;
  }
  
  .step:not(:last-child)::after {
    display: none;
  }
  
  .form-row {
    grid-template-columns: 1fr;
  }
  
  .step-buttons {
    flex-direction: column;
    gap: 15px;
  }
  
  .btn-back, .btn-next, .btn-pay {
    width: 100%;
  }
  
  .code-input-group {
    flex-direction: column;
  }
  
  .form-section {
    padding: 25px 20px;
  }
  
  .modal-content {
    padding: 30px 20px;
  }
}
</style>