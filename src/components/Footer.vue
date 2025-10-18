<template>
  <footer class="footer">
    <div class="footer-container">
      <!-- Logo y Razón Social -->
      <div class="footer-logo">
        <img :src="logo" alt="Logo" />
        <p>Razón Social: Vmi Telecom</p>
        <p>RUC: 20301837896</p>
      </div>

      <!-- Contacto -->
      <div class="footer-section">
        <h4>Contacto</h4>
        <p>(+51) 940 - 377 - 405</p>
        <!-- <p>Jr. Mariscal la Mar 991, Magdalena del Mar</p> -->
      </div>

      <!-- Legales -->
      <div class="footer-section">
        <h4>Legales</h4>
        <ul>
          <li><a href="#">Condiciones de Uso</a></li>
          <li><a href="#">Políticas de Cookies</a></li>
          <li><a href="#">Información Legal</a></li>
          <li><a href="#">Políticas de Privacidad</a></li>
          <li><a href="#">Libro de Reclamaciones</a></li>
        </ul>
      </div>

      <!-- Otros enlaces -->
      <div class="footer-section">
        <h4>Los Portales</h4>
        <ul>
          <li><a href="#">Corporativo</a></li>
          <li><a href="#">Departamentos</a></li>
          <li><a href="#">Hoteles</a></li>
          <li><a href="#">Facturación Electrónica</a></li>
        </ul>
      </div>

      <!-- Redes Sociales -->
      <div class="footer-section">
        <h4>Síguenos</h4>
        <div class="social-icons">
          <a href="https://facebook.com" target="_blank"><i class="fab fa-facebook-f"></i></a>
          <a href="https://instagram.com" target="_blank"><i class="fab fa-instagram"></i></a>
          <a href="https://tiktok.com" target="_blank"><i class="fab fa-tiktok"></i></a>
          <a href="https://youtube.com" target="_blank"><i class="fab fa-youtube"></i></a>
        </div>
      </div>
    </div>

    <!-- Copyright -->
    <div class="footer-bottom">
      <p>Copyright © 2024 Los Portales</p>
      <p>Todos los derechos reservados | Términos y condiciones | Políticas de Privacidad</p>
    </div>
  </footer>
</template>

<script>
import logo from '../assets/header/logoro.png'

export default {
  name: "Footer",
  data() {
    return { logo }
  }
}
</script>

<style>
.footer {
  position: relative;
  background: #292E4B;
  color: #f3f4f6;
  margin-top: 0;
  padding-top: 120px; /* espacio extra por la franja verde más grande */
}

/* 🔹 Franja verde */
.footer-top {
  position: absolute;
  top: -80px;
  left: 0;
  width: 100%;
  display: flex;
  justify-content: center;
}

.footer-top-box {
  position: relative;
  background: #34B26E;
  color: white;
  padding: 60px 80px;
  width: 85%;
  max-width: 1100px;
  border-top-left-radius: 60px;
  border-bottom-right-radius: 60px;
  overflow: hidden;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
}

/* Imagen difuminada */
.footer-top-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: url("https://images.unsplash.com/photo-1556740738-b6a63e27c4df");
  background-size: cover;
  background-position: center;
  opacity: 0.15;
  filter: blur(2px);
  z-index: 0;
}

/* Contenido */
.footer-top-content {
  position: relative;
  z-index: 1;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 30px;
  flex-wrap: wrap;
}

.footer-texto {
  flex: 1;
  min-width: 250px;
}

.footer-top-content h3 {
  font-size: 26px;
  font-weight: 700;
  margin-bottom: 10px;
}

.footer-top-content p {
  font-size: 16px;
  max-width: 500px;
}

/* 🔹 Botón con la misma forma que la franja */
.btn-asesoria {
  background: white;
  color: #10b981;
  border: none;
  padding: 15px 40px;
  border-top-left-radius: 30px;
  border-bottom-right-radius: 30px;
  cursor: pointer;
  font-weight: 600;
  font-size: 16px;
  transition: all 0.3s ease;
}

.btn-asesoria:hover {
  background: #292E4B;
  color: #ffffff;  
  transform: scale(1.05);
}

/* 🔹 Cuerpo del footer */
.footer-container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 30px;
  max-width: 1400px;
  margin: auto;
  padding: 40px 20px 20px;
}

.footer-logo img {
  height: 70px;
  margin-bottom: 10px;
  max-width: 80%;
  height: auto;
}

.footer-section h4 {
  margin-bottom: 15px;
  font-size: 16px;
  color: #10b981;
}

.footer-section ul {
  list-style: none;
  padding: 0;
}

.footer-section ul li {
  margin-bottom: 8px;
}

.footer-section ul li a {
  color: #d1d5db;
  text-decoration: none;
  transition: color 0.3s;
}

.footer-section ul li a:hover {
  color: #10b981;
}

/* 🔹 Redes sociales */
.social-icons {
  display: flex;
  gap: 18px;
  margin-top: 10px;
  flex-wrap: wrap;
  justify-content: flex-start;
}

.social-icons a {
  font-size: 28px;
  color: #d1d5db;
  transition: color 0.3s, transform 0.2s;
}

.social-icons a:hover {
  color: #10b981;
  transform: scale(1.2);
}

/* 🔹 Copyright */
.footer-bottom {
  text-align: center;
  border-top: 1px solid #374151;
  margin-top: 30px;
  padding: 15px;
  font-size: 14px;
  color: #9ca3af;
}

/* 🔹 Responsivo */
@media (max-width: 1024px) {
  .footer-top-box {
    width: 90%;
    padding: 50px 40px;
  }

  .footer-top-content h3 {
    font-size: 24px;
  }

  .footer-top-content p {
    font-size: 15px;
  }
}

@media (max-width: 768px) {
  .footer-top-content {
    flex-direction: column;
    text-align: center;
  }

  .footer-top-box {
    padding: 40px 25px;
  }

  .footer-top-content h3 {
    font-size: 22px;
  }

  .btn-asesoria {
    margin-top: 15px;
    width: 100%;
    max-width: 280px;
  }

  .social-icons {
    justify-content: center;
  }

  .footer-container {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 480px) {
  .footer {
    padding-top: 100px;
  }

  .footer-top-box {
    width: 95%;
    padding: 30px 20px;
    border-radius: 30px;
  }

  .footer-top-content h3 {
    font-size: 20px;
  }

  .footer-top-content p {
    font-size: 14px;
  }

  .btn-asesoria {
    padding: 12px 25px;
    font-size: 15px;
  }

  .footer-container {
    grid-template-columns: 1fr;
    text-align: center;
  }

  .footer-section h4 {
    font-size: 15px;
  }

  .social-icons a {
    font-size: 24px;
  }
}
</style>
