<template>
  <div class="whatsapp-container">
    <!-- Mensaje emergente -->
    <div class="whatsapp-message">
      ¿Necesitas ayuda?
    </div>

    <!-- Botón WhatsApp con mensaje predefinido -->
    <a 
      :href="whatsappLink" 
      target="_blank" 
      class="whatsapp-float"
    >
      <i class="fab fa-whatsapp"></i>
      <span class="whatsapp-badge">1</span>
    </a>
  </div>
</template>

<script>
export default {
  name: "WhatsappButton",
  data() {
    return {
      numero: "51999999999", // Tu número de WhatsApp
      mensaje: "Hola, necesito realizar alguna compra😊." // Mensaje predefinido
    }
  },
  computed: {
    whatsappLink() {
      // Codificamos el mensaje para que funcione correctamente en URL
      return `https://wa.me/${this.numero}?text=${encodeURIComponent(this.mensaje)}`
    }
  }
};
</script>

<style scoped>
/* Contenedor del botón y mensaje */
.whatsapp-container {
  position: fixed;
  bottom: 20px;
  left: 20px; /* Botón a la izquierda */
  z-index: 1000;
  display: flex;
  align-items: center;
  gap: 10px;
}

/* 💬 Burbuja de mensaje */
.whatsapp-message {
  background: white;
  color: #333;
  padding: 10px 15px;
  border-radius: 15px;
  box-shadow: 0 4px 10px rgba(0,0,0,0.2);
  font-size: 0.9rem;
  animation: fadeIn 1s ease-in-out;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateX(-20px); } /* Animación desde la izquierda */
  to { opacity: 1; transform: translateX(0); }
}

/* 📱 Botón flotante */
.whatsapp-float {
  position: relative;
  background-color: #25D366;
  color: white;
  border-radius: 50%;
  width: 70px;
  height: 70px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2.5rem;
  box-shadow: 0 4px 10px rgba(0,0,0,0.3);
  transition: transform 0.3s;
  overflow: visible;
}

.whatsapp-float:hover {
  transform: scale(1.1);
}

/* 🔴 Notificación tipo badge */
.whatsapp-badge {
  position: absolute;
  top: 10px;
  left: 10px; /* Ajustado a la izquierda */
  background: red;
  color: white;
  font-size: 0.8rem;
  font-weight: bold;
  padding: 3px 7px;
  border-radius: 50%;
  box-shadow: 0 2px 5px rgba(0,0,0,0.3);
}

/* 💫 Efecto pulsante (onda expansiva) */
.whatsapp-float::before {
  content: "";
  position: absolute;
  width: 100%;
  height: 100%;
  background-color: rgba(37, 211, 102, 0.5);
  border-radius: 50%;
  z-index: -1;
  animation: pulse 1.8s infinite;
}

@keyframes pulse {
  0% { transform: scale(1); opacity: 0.7; }
  70% { transform: scale(1.8); opacity: 0; }
  100% { transform: scale(1); opacity: 0; }
}

/* ✨ Efecto de brillo tipo estrella */
.whatsapp-float::after {
  content: "";
  position: absolute;
  width: 20px;
  height: 20px;
  background: radial-gradient(circle, rgba(255,255,255,0.8) 0%, transparent 70%);
  border-radius: 50%;
  top: 10px;
  left: 10px; /* Ajustado a la izquierda */
  animation: sparkle 2s infinite ease-in-out;
}

@keyframes sparkle {
  0%, 100% { opacity: 0; transform: scale(0.8); }
  50% { opacity: 1; transform: scale(1.5); }
}

/* 📱 Ajuste para móviles */
@media (max-width: 600px) {
  .whatsapp-float {
    width: 60px;
    height: 60px;
    font-size: 2rem;
  }

  .whatsapp-message {
    font-size: 0.8rem;
    padding: 8px 12px;
  }
}
</style>
