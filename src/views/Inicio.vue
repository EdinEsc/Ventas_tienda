<template>
  <div class="inicio">

    <!-- Hero -->
    <section class="hero">
      <div class="hero-text">
        <h1>¡Vive una experiencia diferente!</h1>
        <p>
          Prados de Paraíso es un proyecto ecológico para casas de campo con vista al mar.
          Ubicado al norte de Lima en el Km 137 de la Panamericana Norte a 10 minutos de Huacho.
          Es un lugar bendecido, que forma parte de un escenario natural y cultural, único en el Perú.
        </p>
        <button class="btn">Más sobre nosotros</button>
      </div>
    </section>

    <!-- Proyectos -->
    <section class="proyectos">
      <h2>Proyectos Prados de Paraíso</h2>
      <p>Descubre nuestras iniciativas que fusionan naturaleza y bienestar para ofrecer un estilo de vida en armonía con el entorno.</p>

      <div class="cards">
        <div class="card">
          <img src="../assets/casa-ecologica.jpg" alt="Casa Huerto Ecológico" />
          <h3>Casa Huerto Ecológico</h3>
          <p>Lotes desde: 500 m²</p>
          <p>Cuota desde: $400</p>
          <p>Proyecto Ecológico</p>
        </div>

        <div class="card">
          <img src="../assets/villa-eco.jpg" alt="Villa Eco-Sostenible" />
          <h3>Villa Eco-Sostenible</h3>
          <p>Lotes desde: 200 m²</p>
          <p>Cuota desde: S/690</p>
          <p>Proyecto Ecológico</p>
        </div>
      </div>
    </section>

    <!-- Ubicación -->
    <section class="ubicacion">
      <h2>Ubicación estratégica</h2>
      <p>
        Ubicado a solo 1 hora y 30 minutos de la ciudad de Lima,
        nos encontramos en el Km. 137 de la Panamericana Norte.
      </p>
      <div class="buttons">
        <a href="#" class="btn-map">Llegar con Waze</a>
        <a href="#" class="btn-map">Llegar con Maps</a>
      </div>
    </section>

    <!-- Contacto -->
    <section class="contacto">
    <h2>¿Necesitas más información?</h2>
    <p>Por favor compártenos tus datos para que un asesor comercial pueda responder a todas tus dudas o consultas.</p>

    <div class="contacto-container">
        <!-- Formulario -->
        <form class="form-contacto" @submit.prevent="enviarFormulario">
        <div class="form-group">
            <label>Nombres:</label>
            <input type="text" v-model="form.nombres" placeholder="Ingresar nombres" required />
        </div>

        <div class="form-group">
            <label>Apellidos:</label>
            <input type="text" v-model="form.apellidos" placeholder="Ingresar apellidos" required />
        </div>

        <div class="form-group">
            <label>Tipo de documento:</label>
            <select v-model="form.tipo_documento">
            <option>DNI</option>
            <option>Pasaporte</option>
            </select>
        </div>

        <div class="form-group">
            <label>Nro de documento:</label>
            <input type="text" v-model="form.numero_documento" placeholder="Nro de documento" />
        </div>

        <div class="form-group">
            <label>Móvil:</label>
            <input type="text" v-model="form.movil" placeholder="Ingresar teléfono" />
        </div>

        <div class="form-group">
            <label>Correo:</label>
            <input type="email" v-model="form.correo" placeholder="Correo electrónico" />
        </div>

        <div class="form-group">
            <label>Distrito de procedencia:</label>
            <input type="text" v-model="form.distrito" placeholder="Distrito de procedencia" />
        </div>

        <div class="form-group">
            <label>Proyecto:</label>
            <select v-model="form.proyecto">
            <option>Seleccione un proyecto</option>
            <option>Casa Huerto Ecológico</option>
            <option>Villa Eco-Sostenible</option>
            </select>
        </div>

        <div class="form-group checkbox">
            <input type="checkbox" v-model="form.autorizo_datos" />
            <label>Autorizo el tratamiento de mis datos personales.</label>
        </div>

        <div class="form-group checkbox">
            <input type="checkbox" v-model="form.autorizo_promociones" />
            <label>Autorizo el envío de promociones, publicidad y eventos.</label>
        </div>

        <button type="submit" class="btn" :disabled="loading">
            {{ loading ? 'Enviando...' : 'Enviar' }}
        </button>

        <p v-if="mensaje" class="mensaje">{{ mensaje }}</p>
        </form>

        <!-- Imagen derecha -->
        <div class="contacto-imagen">
        <img src="../assets/CONTACTO.jpg" alt="Contacto" />
        </div>
    </div>
    </section>


    <!-- Footer -->
    <footer class="footer">
      <p>Calle Los Libertadores 155, oficina 302, San Isidro</p>
      <p>ventas@pradosdeparaiso.com.pe | +51 954 114 394</p>
      <p>Visite nuestros proyectos: Villa Eco Sostenible | Casa Huerto Ecológico</p>
      <p>Términos y Condiciones | Política de privacidad | Contáctanos</p>
      <p>Copyright© 2024 - Prados de Paraíso. Todos los derechos reservados.</p>
      <p>Hecho con ❤️ por tannua.com</p>
    </footer>

  </div>

  
</template>



<script>
import axios from 'axios';

export default {
  name: "Inicio",
  data() {
    return {
      form: {
        nombres: '',
        apellidos: '',
        tipo_documento: 'DNI',
        numero_documento: '',
        movil: '',
        correo: '',
        distrito: '',
        proyecto: '',
        autorizo_datos: false,
        autorizo_promociones: false,
      },
      loading: false,
      mensaje: ''
    };
  },
  methods: {
    async enviarFormulario() {
      this.loading = true;
      this.mensaje = '';
      try {
        const response = await axios.post('http://127.0.0.1:8000/api/contactos', this.form);
        console.log(response.data);
        this.mensaje = 'Formulario enviado correctamente!';
        // Limpiar formulario
        this.form = {
          nombres: '',
          apellidos: '',
          tipo_documento: 'DNI',
          numero_documento: '',
          movil: '',
          correo: '',
          distrito: '',
          proyecto: '',
          autorizo_datos: false,
          autorizo_promociones: false,
        };
      } catch (error) {
        console.error(error);
        this.mensaje = 'Error al enviar el formulario.';
      } finally {
        this.loading = false;
      }
    }
  }
};
</script>


<style scoped>
/* ---------------------------
   FUENTE Y COLORES PRINCIPALES
--------------------------- */
.inicio {
  font-family: 'Orbitron', sans-serif; /* Tipografía futurista */
  color: #e0e0e0;
  line-height: 1.6;
  background: linear-gradient(135deg, #0f2027, #203a43, #2c5364);
  scroll-behavior: smooth;
}

/* ---------------------------
   HERO
--------------------------- */
.hero {
  background: linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('../assets/hero.jpg') center/cover no-repeat;
  color: #fff;
  text-align: center;
  padding: 6rem 2rem;
  border-bottom: 2px solid #facc15;
}

.hero h1 {
  font-size: 3.2rem;
  font-weight: 800;
  margin-bottom: 1rem;
  text-shadow: 0 0 10px #facc15, 0 0 20px #facc15;
  animation: glow 2s ease-in-out infinite alternate;
}

.hero p {
  font-size: 1.2rem;
  max-width: 700px;
  margin: 0 auto 2rem auto;
  text-shadow: 0 0 5px #fff;
}

.btn {
  background: linear-gradient(90deg, #facc15, #eab308);
  color: #1e293b;
  padding: 0.8rem 1.5rem;
  border: none;
  border-radius: 50px;
  cursor: pointer;
  font-weight: 700;
  box-shadow: 0 0 15px #facc15;
  transition: all 0.4s ease;
}

.btn:hover {
  transform: scale(1.1);
  box-shadow: 0 0 25px #facc15, 0 0 50px #facc15;
}

/* ---------------------------
   PROYECTOS
--------------------------- */
.proyectos {
  padding: 4rem 2rem;
  text-align: center;
  background: rgba(0,0,0,0.3);
}

.proyectos h2 {
  font-size: 2.5rem;
  margin-bottom: 1rem;
  color: #facc15;
  text-shadow: 0 0 8px #facc15;
}

.proyectos p {
  margin-bottom: 2rem;
  color: #d1d5db;
}

.cards {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 2rem;
}

.card {
  background: linear-gradient(145deg, #1f2937, #334155);
  border-radius: 15px;
  padding: 1rem;
  width: 280px;
  text-align: center;
  box-shadow: 0 0 20px rgba(250, 205, 21, 0.6), 0 10px 30px rgba(0,0,0,0.3);
  transition: transform 0.5s ease, box-shadow 0.5s ease;
}

.card img {
  width: 100%;
  border-radius: 10px;
  margin-bottom: 1rem;
  transition: transform 0.5s ease;
}

.card h3 {
  font-size: 1.4rem;
  margin-bottom: 0.5rem;
  color: #facc15;
}

.card p {
  margin: 0.3rem 0;
  color: #e0e0e0;
}

.card:hover {
  transform: translateY(-10px) scale(1.05);
  box-shadow: 0 0 30px #facc15, 0 15px 40px rgba(0,0,0,0.4);
}

.card:hover img {
  transform: scale(1.05) rotate(-2deg);
}

/* ---------------------------
   UBICACIÓN
--------------------------- */
.ubicacion {
  padding: 4rem 2rem;
  text-align: center;
}

.buttons {
  margin-top: 1rem;
}

.btn-map {
  background: linear-gradient(135deg, #0f2027, #2c5364);
  color: #facc15;
  padding: 0.6rem 1.2rem;
  margin: 0 0.5rem;
  border-radius: 30px;
  text-decoration: none;
  font-weight: 700;
  box-shadow: 0 0 10px #facc15;
  transition: all 0.3s ease;
}

.btn-map:hover {
  transform: scale(1.1);
  box-shadow: 0 0 20px #facc15, 0 0 40px #facc15;
}

/* ---------------------------
   CONTACTO
--------------------------- */
.contacto {
  padding: 4rem 2rem;
  background: linear-gradient(to right, rgba(31,41,55,0.9), rgba(52,64,85,0.9));
}

.form-contacto {
  max-width: 700px;
  margin: 2rem auto 0 auto;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
}

.form-group input,
.form-group select {
  padding: 0.8rem;
  border-radius: 10px;
  border: 1px solid #facc15;
  background: rgba(255,255,255,0.05);
  color: #fff;
  transition: all 0.3s ease;
}

.form-group input:focus,
.form-group select:focus {
  outline: none;
  box-shadow: 0 0 10px #facc15;
  border-color: #facc15;
}

.checkbox {
  flex-direction: row;
  align-items: center;
}

.checkbox input {
  width: auto;
  margin-right: 0.5rem;
}

/* ---------------------------
   FOOTER
--------------------------- */
.footer {
  background-color: #1e293b;
  color: #fff;
  text-align: center;
  padding: 2rem 1rem;
  font-size: 0.9rem;
  border-top: 2px solid #facc15;
}

/* ---------------------------
   ANIMACIONES
--------------------------- */
@keyframes glow {
  0% { text-shadow: 0 0 5px #facc15; }
  50% { text-shadow: 0 0 20px #facc15, 0 0 30px #facc15; }
  100% { text-shadow: 0 0 5px #facc15; }
}

/* ---------------------------
   RESPONSIVE
--------------------------- */
@media (max-width: 768px) {
  .cards {
    flex-direction: column;
    align-items: center;
  }

  .hero h1 {
    font-size: 2.2rem;
  }

  .hero p {
    font-size: 1rem;
  }

  .btn-map {
    margin: 0.5rem 0;
  }
}



.contacto-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 3rem;
  margin-top: 2rem;
}

.form-contacto {
  flex: 1;
  background: rgba(255,255,255,0.05);
  padding: 2rem;
  border-radius: 20px;
  box-shadow: 0 0 20px rgba(250, 205, 21, 0.6);
}

.contacto-imagen {
  flex: 1;
  display: flex;
  justify-content: center;
}

.contacto-imagen img {
  width: 100%;
  max-width: 500px;
  border-radius: 20px;
  box-shadow: 0 0 30px rgba(250, 205, 21, 0.5);
  transition: transform 0.5s ease;
}

.contacto-imagen img:hover {
  transform: scale(1.05) rotate(-1deg);
}

/* Responsive */
@media (max-width: 768px) {
  .contacto-container {
    flex-direction: column;
  }

  .contacto-imagen {
    margin-top: 2rem;
  }
}

</style>
