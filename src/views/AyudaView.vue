<template>
  <div class="ayuda-container">
    <!-- Hero Section -->
    <section class="hero-ayuda">
      <div class="hero-content">
        <h1 class="titulo-ayuda">Centro de Ayuda</h1>
        <p class="subtitulo-ayuda">¿En qué podemos ayudarte?</p>
        
        <!-- Barra de búsqueda MEJORADA con búsqueda inteligente -->
        <div class="buscador-ayuda">
          <input 
            type="text" 
            v-model="terminoBusqueda" 
            placeholder="Buscar en ayuda (ej: tallas, envíos, devoluciones)..."
            class="input-busqueda"
            @keyup.enter="buscarAyuda"
            @input="sugerirBusqueda"
          >
          <button class="btn-buscar" @click="buscarAyuda">
            <i class="fas fa-search"></i>
          </button>
          
          <!-- Sugerencias de búsqueda -->
          <div v-if="mostrarSugerencias && sugerencias.length > 0" class="sugerencias-busqueda">
            <div 
              v-for="sugerencia in sugerencias" 
              :key="sugerencia.id"
              class="sugerencia-item"
              @click="seleccionarSugerencia(sugerencia)"
            >
              <i :class="sugerencia.icono"></i>
              {{ sugerencia.texto }}
            </div>
          </div>
        </div>
        
        <!-- Búsquedas rápidas -->
        <div class="busquedas-rapidas">
          <span>Búsquedas frecuentes:</span>
          <button 
            v-for="rapida in busquedasRapidas" 
            :key="rapida.termino"
            class="btn-rapida"
            @click="busquedaRapida(rapida)"
          >
            {{ rapida.texto }}
          </button>
        </div>
      </div>
    </section>

    <!-- Sección Principal de Ayuda -->
    <section class="contenido-ayuda">
      <div class="categorias-ayuda">
        <!-- Navegación lateral -->
        <nav class="navegacion-ayuda">
          <h3>Categorías</h3>
          <ul>
            <li 
              v-for="categoria in categorias" 
              :key="categoria.id"
              :class="{ activa: categoriaActiva === categoria.id }"
              @click="cambiarCategoria(categoria.id)"
            >
              <i :class="categoria.icono"></i>
              {{ categoria.nombre }}
            </li>
          </ul>
        </nav>

        <!-- Contenido principal -->
        <div class="secciones-contenido">
          <!-- Preguntas Frecuentes -->
          <section v-show="categoriaActiva === 'faq'" class="seccion-ayuda">
            <h2><i class="fas fa-question-circle"></i> Preguntas Frecuentes</h2>
            <div class="faq-grid">
              <div 
                v-for="(faq, index) in preguntasFrecuentes" 
                :key="index" 
                class="faq-item"
                :class="{ abierto: faq.abierto }"
              >
                <div class="faq-pregunta" @click="toggleFaq(index)">
                  <h3>{{ faq.pregunta }}</h3>
                  <span class="faq-icono">{{ faq.abierto ? '−' : '+' }}</span>
                </div>
                <div class="faq-respuesta" v-show="faq.abierto">
                  <p>{{ faq.respuesta }}</p>
                </div>
              </div>
            </div>
          </section>

          <!-- Guía de Tallas -->
          <section v-show="categoriaActiva === 'tallas'" class="seccion-ayuda">
            <h2><i class="fas fa-ruler-combined"></i> Guía de Tallas</h2>
            <div class="guia-tallas">
              <div class="tabs-tallas">
                <button 
                  v-for="tab in tabsTallas" 
                  :key="tab.id"
                  :class="{ activa: tabActiva === tab.id }"
                  @click="tabActiva = tab.id"
                  class="tab-talla"
                >
                  <i :class="tab.icono"></i>
                  {{ tab.nombre }}
                </button>
              </div>

              <!-- Tabla de tallas Hombre -->
              <div v-show="tabActiva === 'hombre'" class="tabla-tallas">
                <h3>Tallas para Hombre</h3>
                <table>
                  <thead>
                    <tr>
                      <th>Talla</th>
                      <th>Pecho (cm)</th>
                      <th>Cintura (cm)</th>
                      <th>Cadera (cm)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="talla in tallasHombre" :key="talla.talla">
                      <td><strong>{{ talla.talla }}</strong></td>
                      <td>{{ talla.pecho }}</td>
                      <td>{{ talla.cintura }}</td>
                      <td>{{ talla.cadera }}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <!-- Tabla de tallas Mujer -->
              <div v-show="tabActiva === 'mujer'" class="tabla-tallas">
                <h3>Tallas para Mujer</h3>
                <table>
                  <thead>
                    <tr>
                      <th>Talla</th>
                      <th>Pecho (cm)</th>
                      <th>Cintura (cm)</th>
                      <th>Cadera (cm)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="talla in tallasMujer" :key="talla.talla">
                      <td><strong>{{ talla.talla }}</strong></td>
                      <td>{{ talla.pecho }}</td>
                      <td>{{ talla.cintura }}</td>
                      <td>{{ talla.cadera }}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <!-- Tabla de tallas Infantil -->
              <div v-show="tabActiva === 'infantil'" class="tabla-tallas">
                <h3>Tallas para Infantil</h3>
                <table>
                  <thead>
                    <tr>
                      <th>Edad</th>
                      <th>Talla</th>
                      <th>Altura (cm)</th>
                      <th>Pecho (cm)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="talla in tallasInfantil" :key="talla.edad">
                      <td><strong>{{ talla.edad }}</strong></td>
                      <td>{{ talla.talla }}</td>
                      <td>{{ talla.altura }}</td>
                      <td>{{ talla.pecho }}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          <!-- Envíos y Entregas -->
          <section v-show="categoriaActiva === 'envios'" class="seccion-ayuda">
            <h2><i class="fas fa-shipping-fast"></i> Envíos y Entregas</h2>
            <div class="info-envios">
              <div class="paso-envio" v-for="(paso, index) in pasosEnvio" :key="index">
                <div class="numero-paso">{{ index + 1 }}</div>
                <div class="contenido-paso">
                  <h3>{{ paso.titulo }}</h3>
                  <p>{{ paso.descripcion }}</p>
                  <span class="tiempo-envio" v-if="paso.tiempo">{{ paso.tiempo }}</span>
                </div>
              </div>
            </div>
            
            <div class="zonas-entrega">
              <h3>Zonas de Entrega</h3>
              <div class="zonas-grid">
                <div class="zona-item" v-for="zona in zonasEntrega" :key="zona.ciudad">
                  <h4>{{ zona.ciudad }}</h4>
                  <p>Tiempo estimado: {{ zona.tiempo }}</p>
                  <span class="costo">{{ zona.costo }}</span>
                </div>
              </div>
            </div>
          </section>

          <!-- Devoluciones -->
          <section v-show="categoriaActiva === 'devoluciones'" class="seccion-ayuda">
            <h2><i class="fas fa-undo-alt"></i> Política de Devoluciones</h2>
            <div class="politica-devoluciones">
              <div class="paso-devolucion" v-for="(paso, index) in pasosDevolucion" :key="index">
                <div class="icono-paso">📦</div>
                <div>
                  <h3>{{ paso.titulo }}</h3>
                  <p>{{ paso.descripcion }}</p>
                </div>
              </div>
            </div>
            
            <div class="condiciones-devolucion">
              <h3>Condiciones</h3>
              <ul>
                <li>Productos deben estar en su estado original</li>
                <li>Etiquetas deben estar intactas</li>
                <li>Plazo máximo: 30 días desde la compra</li>
                <li>El reembolso se procesa en 5-7 días hábiles</li>
              </ul>
            </div>
          </section>

          <!-- Contacto -->
          <section v-show="categoriaActiva === 'contacto'" class="seccion-ayuda">
            <h2><i class="fas fa-headset"></i> Contacto</h2>
            <div class="info-contacto">
              <div class="canales-contacto">
                <div class="canal" v-for="canal in canalesContacto" :key="canal.tipo">
                  <div class="icono-canal">{{ canal.icono }}</div>
                  <div>
                    <h3>{{ canal.tipo }}</h3>
                    <p>{{ canal.detalle }}</p>
                    <span class="horario" v-if="canal.horario">{{ canal.horario }}</span>
                  </div>
                </div>
              </div>

              <!-- Formulario de Contacto -->
              <form class="formulario-contacto" @submit.prevent="enviarConsulta">
                <h3>Envíanos un mensaje</h3>
                <div class="campo-formulario">
                  <label>Nombre completo</label>
                  <input type="text" v-model="formulario.nombre" required>
                </div>
                <div class="campo-formulario">
                  <label>Email</label>
                  <input type="email" v-model="formulario.email" required>
                </div>
                <div class="campo-formulario">
                  <label>Asunto</label>
                  <select v-model="formulario.asunto" required>
                    <option value="">Seleccionar asunto</option>
                    <option value="consulta">Consulta general</option>
                    <option value="devolucion">Devolución</option>
                    <option value="envio">Problema con envío</option>
                    <option value="producto">Información de producto</option>
                  </select>
                </div>
                <div class="campo-formulario">
                  <label>Mensaje</label>
                  <textarea v-model="formulario.mensaje" rows="5" required></textarea>
                </div>
                <button type="submit" class="btn-enviar">Enviar mensaje</button>
              </form>
            </div>
          </section>

          <!-- Resultados de Búsqueda -->
          <section v-show="terminoBusqueda && resultadosBusqueda.length > 0" class="seccion-ayuda">
            <h2><i class="fas fa-search"></i> Resultados de búsqueda para "{{ terminoBusqueda }}"</h2>
            <div class="resultados-busqueda">
              <div 
                v-for="resultado in resultadosBusqueda" 
                :key="resultado.id"
                class="resultado-item"
                @click="navegarAResultado(resultado)"
              >
                <div class="resultado-header">
                  <h3>{{ resultado.titulo }}</h3>
                  <span class="categoria-resultado">{{ resultado.categoria }}</span>
                </div>
                <p>{{ resultado.descripcion }}</p>
                <div class="resultado-puntos">
                  <span class="punto" v-for="punto in resultado.puntos" :key="punto">• {{ punto }}</span>
                </div>
              </div>
            </div>
          </section>

          <!-- Sin resultados -->
          <section v-show="terminoBusqueda && resultadosBusqueda.length === 0" class="seccion-ayuda">
            <div class="sin-resultados">
              <i class="fas fa-search fa-3x"></i>
              <h3>No encontramos resultados para "{{ terminoBusqueda }}"</h3>
              <p>Intenta con otros términos o navega por nuestras categorías de ayuda.</p>
              <button @click="terminoBusqueda = ''" class="btn-limpiar">Ver todas las categorías</button>
            </div>
          </section>
        </div>
      </div>
    </section>

    <!-- Chat de Ayuda Flotante -->
    <div class="chat-flotante" :class="{ minimizado: chatMinimizado }">
      <div class="chat-header" @click="toggleChat">
        <span><i class="fas fa-robot"></i> ¿Necesitas ayuda?</span>
        <button class="btn-minimizar">{{ chatMinimizado ? '+' : '−' }}</button>
      </div>
      <div class="chat-contenido" v-show="!chatMinimizado">
        <div class="mensajes-chat">
          <div class="mensaje mensaje-sistema">
            <p>¡Hola! Soy tu asistente virtual. ¿En qué puedo ayudarte hoy?</p>
          </div>
        </div>
        <div class="input-chat">
          <input 
            type="text" 
            v-model="mensajeChat" 
            placeholder="Escribe tu pregunta..."
            @keyup.enter="enviarMensajeChat"
          >
          <button @click="enviarMensajeChat"><i class="fas fa-paper-plane"></i></button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'AyudaPage',
  data() {
    return {
      terminoBusqueda: '',
      categoriaActiva: 'faq',
      tabActiva: 'hombre',
      chatMinimizado: true,
      mensajeChat: '',
      mostrarSugerencias: false,
      formulario: {
        nombre: '',
        email: '',
        asunto: '',
        mensaje: ''
      },
      // 🔹 BÚSQUEDA INTELIGENTE - SUGERENCIAS
      sugerencias: [],
      busquedasRapidas: [
        { texto: 'Cómo devolver un producto', termino: 'devolver producto' },
        { texto: 'Tallas para mujer', termino: 'talla mujer' },
        { texto: 'Tiempo de entrega', termino: 'envio tiempo' },
        { texto: 'Cambiar talla', termino: 'cambiar talla' },
        { texto: 'Estado de pedido', termino: 'seguimiento pedido' }
      ],
      categorias: [
        { id: 'faq', nombre: 'Preguntas Frecuentes', icono: 'fas fa-question-circle' },
        { id: 'tallas', nombre: 'Guía de Tallas', icono: 'fas fa-ruler-combined' },
        { id: 'envios', nombre: 'Envíos y Entregas', icono: 'fas fa-shipping-fast' },
        { id: 'devoluciones', nombre: 'Devoluciones', icono: 'fas fa-undo-alt' },
        { id: 'contacto', nombre: 'Contacto', icono: 'fas fa-headset' }
      ],
      tabsTallas: [
        { id: 'hombre', nombre: 'Hombre', icono: 'fas fa-male' },
        { id: 'mujer', nombre: 'Mujer', icono: 'fas fa-female' },
        { id: 'infantil', nombre: 'Infantil', icono: 'fas fa-child' }
      ],
      preguntasFrecuentes: [
        {
          pregunta: '¿Cómo realizo un pedido?',
          respuesta: 'Para realizar un pedido, simplemente navega por nuestras categorías, selecciona el producto que deseas, elige tu talla y haz clic en "Añadir al carrito". Luego, procede al checkout para completar tu compra.',
          abierto: true
        },
        {
          pregunta: '¿Cuáles son los métodos de pago aceptados?',
          respuesta: 'Aceptamos tarjetas de crédito/débito (Visa, MasterCard), PayPal, y transferencias bancarias. Todos los pagos son procesados de forma segura.',
          abierto: false
        },
        {
          pregunta: '¿Puedo modificar o cancelar mi pedido?',
          respuesta: 'Puedes modificar o cancelar tu pedido dentro de las primeras 2 horas después de realizarlo. Después de este tiempo, el pedido entra en proceso de preparación y no puede ser modificado.',
          abierto: false
        },
        {
          pregunta: '¿Cómo sé mi talla correcta?',
          respuesta: 'Te recomendamos consultar nuestra guía de tallas detallada. Si aún tienes dudas, nuestro equipo de atención al cliente puede asesorarte para encontrar la talla perfecta.',
          abierto: false
        },
        {
          pregunta: '¿Hacen envíos internacionales?',
          respuesta: 'Actualmente realizamos envíos dentro de Perú. Estamos trabajando para expandirnos a otros países próximamente.',
          abierto: false
        }
      ],
      tallasHombre: [
        { talla: 'S', pecho: '86-91', cintura: '71-76', cadera: '86-91' },
        { talla: 'M', pecho: '91-97', cintura: '76-81', cadera: '91-97' },
        { talla: 'L', pecho: '97-102', cintura: '81-86', cadera: '97-102' },
        { talla: 'XL', pecho: '102-107', cintura: '86-91', cadera: '102-107' }
      ],
      tallasMujer: [
        { talla: 'S', pecho: '82-87', cintura: '64-69', cadera: '87-92' },
        { talla: 'M', pecho: '87-92', cintura: '69-74', cadera: '92-97' },
        { talla: 'L', pecho: '92-97', cintura: '74-79', cadera: '97-102' },
        { talla: 'XL', pecho: '97-102', cintura: '79-84', cadera: '102-107' }
      ],
      tallasInfantil: [
        { edad: '2-3 años', talla: '2', altura: '92-98', pecho: '53-55' },
        { edad: '4-5 años', talla: '4', altura: '104-110', pecho: '55-57' },
        { edad: '6-7 años', talla: '6', altura: '116-122', pecho: '57-59' },
        { edad: '8-9 años', talla: '8', altura: '128-134', pecho: '59-61' },
        { edad: '10-11 años', talla: '10', altura: '140-146', pecho: '61-63' },
        { edad: '12-13 años', talla: '12', altura: '152-158', pecho: '63-65' }
      ],
      pasosEnvio: [
        {
          titulo: 'Procesamiento del pedido',
          descripcion: 'Revisamos y confirmamos tu pedido',
          tiempo: '24-48 horas'
        },
        {
          titulo: 'Preparación',
          descripcion: 'Empacamos tu pedido con cuidado',
          tiempo: '24 horas'
        },
        {
          titulo: 'Envío',
          descripcion: 'Tu pedido está en camino',
          tiempo: '2-5 días hábiles'
        },
        {
          titulo: 'Entrega',
          descripcion: 'Recibe tu pedido en la puerta de tu casa'
        }
      ],
      zonasEntrega: [
        { ciudad: 'Lima Metropolitana', tiempo: '1-2 días', costo: 'GRATIS' },
        { ciudad: 'Callao', tiempo: '1-2 días', costo: 'GRATIS' },
        { ciudad: 'Provincias', tiempo: '3-5 días', costo: 'S/ 15-25' }
      ],
      pasosDevolucion: [
        {
          titulo: 'Solicita la devolución',
          descripcion: 'Comunícate con nosotros dentro de los 30 días posteriores a la compra'
        },
        {
          titulo: 'Empaca el producto',
          descripcion: 'Asegúrate de que esté en perfecto estado con todas sus etiquetas'
        },
        {
          titulo: 'Programa la recolección',
          descripcion: 'Coordina la recolección gratuita de tu paquete'
        },
        {
          titulo: 'Recibe tu reembolso',
          descripcion: 'Procesamos tu reembolso en 5-7 días hábiles'
        }
      ],
      canalesContacto: [
        {
          tipo: 'WhatsApp',
          detalle: '+51 999 888 777',
          icono: '💬',
          horario: 'Lun-Vie: 9AM - 6PM'
        },
        {
          tipo: 'Email',
          detalle: 'hola@tienda.com',
          icono: '✉️',
          horario: 'Respuesta en 24h'
        },
        {
          tipo: 'Teléfono',
          detalle: '(01) 234-5678',
          icono: '📞',
          horario: 'Lun-Sab: 8AM - 8PM'
        }
      ],
      resultadosBusqueda: [],
      // 🔹 BASE DE DATOS DE BÚSQUEDA INTELIGENTE
      baseConocimiento: [
        {
          id: 1,
          titulo: 'Cómo realizar un pedido',
          descripcion: 'Guía paso a paso para completar tu compra en nuestra tienda online',
          categoria: 'Preguntas Frecuentes',
          tipo: 'faq',
          puntos: ['Selecciona productos', 'Elige talla', 'Procede al pago'],
          palabrasClave: ['pedido', 'comprar', 'orden', 'realizar pedido', 'cómo comprar']
        },
        {
          id: 2,
          titulo: 'Guía de tallas para hombre',
          descripcion: 'Tabla completa de medidas para encontrar tu talla perfecta en ropa masculina',
          categoria: 'Guía de Tallas',
          tipo: 'tallas',
          puntos: ['Tallas S, M, L, XL', 'Medidas en centímetros', 'Tabla de conversión'],
          palabrasClave: ['talla hombre', 'tallas masculinas', 'medidas hombre', 'talla S M L XL']
        },
        {
          id: 3,
          titulo: 'Guía de tallas para mujer',
          descripcion: 'Tabla completa de medidas para encontrar tu talla perfecta en ropa femenina',
          categoria: 'Guía de Tallas',
          tipo: 'tallas',
          puntos: ['Tallas S, M, L, XL', 'Medidas precisas', 'Recomendaciones'],
          palabrasClave: ['talla mujer', 'tallas femeninas', 'medidas mujer', 'tallas dama']
        },
        {
          id: 4,
          titulo: 'Tiempos de entrega',
          descripcion: 'Información sobre plazos de entrega según tu ubicación',
          categoria: 'Envíos y Entregas',
          tipo: 'envios',
          puntos: ['Lima: 1-2 días', 'Provincias: 3-5 días', 'Seguimiento online'],
          palabrasClave: ['entrega', 'envio', 'tiempo entrega', 'cuándo llega', 'plazo entrega']
        },
        {
          id: 5,
          titulo: 'Política de devoluciones',
          descripcion: 'Todo lo que necesitas saber sobre devolver un producto',
          categoria: 'Devoluciones',
          tipo: 'devoluciones',
          puntos: ['30 días para devolver', 'Producto en estado original', 'Reembolso en 5-7 días'],
          palabrasClave: ['devolución', 'reembolso', 'devolver producto', 'cambiar producto']
        },
        {
          id: 6,
          titulo: 'Métodos de pago aceptados',
          descripcion: 'Lista de todas las formas de pago disponibles en nuestra tienda',
          categoria: 'Preguntas Frecuentes',
          tipo: 'faq',
          puntos: ['Tarjetas crédito/débito', 'PayPal', 'Transferencia bancaria'],
          palabrasClave: ['pago', 'tarjeta', 'paypal', 'transferencia', 'métodos pago']
        }
      ]
    }
  },
  methods: {
    cambiarCategoria(categoriaId) {
      this.categoriaActiva = categoriaId;
      this.terminoBusqueda = '';
      this.mostrarSugerencias = false;
    },
    
    toggleFaq(index) {
      this.preguntasFrecuentes[index].abierto = !this.preguntasFrecuentes[index].abierto;
    },
    
    // 🔹 BÚSQUEDA INTELIGENTE MEJORADA
    buscarAyuda() {
      if (!this.terminoBusqueda.trim()) {
        this.resultadosBusqueda = [];
        this.mostrarSugerencias = false;
        return;
      }
      
      const termino = this.terminoBusqueda.toLowerCase().trim();
      console.log("Buscando en ayuda:", termino);
      
      // Cerrar sugerencias
      this.mostrarSugerencias = false;
      
      // Buscar en la base de conocimiento
      this.resultadosBusqueda = this.baseConocimiento.filter(item => {
        const enTitulo = item.titulo.toLowerCase().includes(termino);
        const enDescripcion = item.descripcion.toLowerCase().includes(termino);
        const enPalabrasClave = item.palabrasClave.some(palabra => 
          palabra.toLowerCase().includes(termino)
        );
        const enPuntos = item.puntos.some(punto => 
          punto.toLowerCase().includes(termino)
        );
        
        return enTitulo || enDescripcion || enPalabrasClave || enPuntos;
      });
      
      // Si no hay resultados, mostrar sugerencias alternativas
      if (this.resultadosBusqueda.length === 0) {
        this.mostrarSugerenciasAlternativas(termino);
      }
    },
    
    // 🔹 SUGERENCIAS DE BÚSQUEDA EN TIEMPO REAL
    sugerirBusqueda() {
      if (this.terminoBusqueda.trim().length > 1) {
        const query = this.terminoBusqueda.toLowerCase().trim();
        
        // Generar sugerencias basadas en la base de conocimiento
        this.sugerencias = this.baseConocimiento
          .filter(item => 
            item.titulo.toLowerCase().includes(query) ||
            item.palabrasClave.some(palabra => palabra.includes(query))
          )
          .slice(0, 5)
          .map(item => ({
            id: item.id,
            texto: item.titulo,
            icono: this.obtenerIconoSugerencia(item.tipo),
            item: item
          }));
        
        // Agregar sugerencias genéricas
        if (this.sugerencias.length < 3) {
          const sugerenciasGenericas = this.generarSugerenciasGenericas(query);
          this.sugerencias = [...this.sugerencias, ...sugerenciasGenericas];
        }
        
        this.mostrarSugerencias = this.sugerencias.length > 0;
      } else {
        this.mostrarSugerencias = false;
        this.sugerencias = [];
      }
    },
    
    // 🔹 GENERAR SUGERENCIAS GENÉRICAS
    generarSugerenciasGenericas(query) {
      const sugerencias = [];
      
      if (query.includes('talla') || query.includes('medida')) {
        sugerencias.push({
          id: 'sug-tallas',
          texto: 'Ver guía de tallas completa',
          icono: 'fas fa-ruler-combined'
        });
      }
      
      if (query.includes('envio') || query.includes('entrega')) {
        sugerencias.push({
          id: 'sug-envios',
          texto: 'Información de envíos y entregas',
          icono: 'fas fa-shipping-fast'
        });
      }
      
      if (query.includes('devol') || query.includes('cambiar')) {
        sugerencias.push({
          id: 'sug-devoluciones',
          texto: 'Política de devoluciones',
          icono: 'fas fa-undo-alt'
        });
      }
      
      if (query.includes('pago') || query.includes('tarjeta')) {
        sugerencias.push({
          id: 'sug-pagos',
          texto: 'Métodos de pago aceptados',
          icono: 'fas fa-credit-card'
        });
      }
      
      return sugerencias.slice(0, 2);
    },
    
    // 🔹 OBTENER ICONO PARA SUGERENCIA
    obtenerIconoSugerencia(tipo) {
      const iconos = {
        'faq': 'fas fa-question-circle',
        'tallas': 'fas fa-ruler-combined',
        'envios': 'fas fa-shipping-fast',
        'devoluciones': 'fas fa-undo-alt',
        'contacto': 'fas fa-headset'
      };
      return iconos[tipo] || 'fas fa-search';
    },
    
    // 🔹 SELECCIONAR SUGERENCIA
    seleccionarSugerencia(sugerencia) {
      if (sugerencia.item) {
        // Es un resultado específico
        this.terminoBusqueda = sugerencia.item.titulo;
        this.buscarAyuda();
        this.navegarAResultado(sugerencia.item);
      } else {
        // Es una sugerencia genérica
        this.terminoBusqueda = sugerencia.texto;
        this.buscarAyuda();
      }
      this.mostrarSugerencias = false;
    },
    
    // 🔹 BÚSQUEDA RÁPIDA
    busquedaRapida(rapida) {
      this.terminoBusqueda = rapida.termino;
      this.buscarAyuda();
    },
    
    // 🔹 MOSTRAR SUGERENCIAS ALTERNATIVAS
    mostrarSugerenciasAlternativas(termino) {
      // Aquí podrías implementar un sistema de "¿Quisiste decir?"
      console.log("No se encontraron resultados para:", termino);
    },
    
    navegarAResultado(resultado) {
      // Navegar a la sección correspondiente
      this.categoriaActiva = resultado.tipo;
      this.terminoBusqueda = '';
      this.mostrarSugerencias = false;
      
      // Scroll to top de la sección
      this.$nextTick(() => {
        const elemento = document.querySelector('.seccion-ayuda');
        if (elemento) {
          elemento.scrollIntoView({ behavior: 'smooth' });
        }
      });
    },
    
    toggleChat() {
      this.chatMinimizado = !this.chatMinimizado;
    },
    
    enviarMensajeChat() {
      if (this.mensajeChat.trim()) {
        // Aquí iría la lógica para enviar el mensaje al backend
        console.log('Mensaje enviado:', this.mensajeChat);
        this.mensajeChat = '';
      }
    },
    
    enviarConsulta() {
      // Lógica para enviar el formulario de contacto
      console.log('Formulario enviado:', this.formulario);
      alert('¡Gracias por tu mensaje! Te contactaremos pronto.');
      
      // Resetear formulario
      this.formulario = {
        nombre: '',
        email: '',
        asunto: '',
        mensaje: ''
      };
    }
  },
  watch: {
    terminoBusqueda(newVal) {
      if (!newVal) {
        this.resultadosBusqueda = [];
        this.mostrarSugerencias = false;
      }
    }
  },
  mounted() {
    // Cerrar sugerencias al hacer clic fuera
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.buscador-ayuda')) {
        this.mostrarSugerencias = false;
      }
    });
  }
}
</script>

<style scoped>
.ayuda-container {
  min-height: 100vh;
  background-color: #f8f9fa;
}

/* Hero Section */
.hero-ayuda {
  background: linear-gradient(135deg, #292E4B 0%, #3a4166 100%);
  color: white;
  padding: 80px 20px;
  text-align: center;
}

.titulo-ayuda {
  font-size: 3.5rem;
  margin-bottom: 1rem;
  font-weight: 700;
}

.subtitulo-ayuda {
  font-size: 1.3rem;
  margin-bottom: 2rem;
  opacity: 0.9;
}

/* 🔹 BUSCADOR MEJORADO CON SUGERENCIAS */
.buscador-ayuda {
  max-width: 600px;
  margin: 0 auto 2rem auto;
  position: relative;
}

.input-busqueda {
  width: 100%;
  padding: 15px 20px;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
}

.btn-buscar {
  position: absolute;
  right: 5px;
  top: 50%;
  transform: translateY(-50%);
  background: #00c853;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 6px;
  cursor: pointer;
  transition: background 0.3s;
}

.btn-buscar:hover {
  background: #00a844;
}

/* 🔹 SUGERENCIAS DE BÚSQUEDA */
.sugerencias-busqueda {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background: white;
  border-radius: 8px;
  box-shadow: 0 4px 15px rgba(0,0,0,0.15);
  margin-top: 5px;
  z-index: 100;
  max-height: 300px;
  overflow-y: auto;
}

.sugerencia-item {
  padding: 12px 15px;
  cursor: pointer;
  border-bottom: 1px solid #eee;
  color: #333;
  transition: background-color 0.2s;
  display: flex;
  align-items: center;
  gap: 10px;
}

.sugerencia-item:hover {
  background-color: #f0f2f5;
  color: #292E4B;
}

.sugerencia-item:last-child {
  border-bottom: none;
}

.sugerencia-item i {
  color: #667eea;
  width: 16px;
}

/* 🔹 BÚSQUEDAS RÁPIDAS */
.busquedas-rapidas {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 10px;
  font-size: 0.9rem;
}

.busquedas-rapidas span {
  opacity: 0.8;
}

.btn-rapida {
  background: rgba(255,255,255,0.1);
  color: white;
  border: 1px solid rgba(255,255,255,0.3);
  padding: 6px 12px;
  border-radius: 20px;
  cursor: pointer;
  font-size: 0.8rem;
  transition: all 0.3s;
}

.btn-rapida:hover {
  background: rgba(255,255,255,0.2);
  border-color: rgba(255,255,255,0.5);
}

/* Contenido Principal */
.contenido-ayuda {
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 20px;
}

.categorias-ayuda {
  display: grid;
  grid-template-columns: 280px 1fr;
  gap: 40px;
}

/* Navegación Lateral */
.navegacion-ayuda {
  background: white;
  border-radius: 12px;
  padding: 25px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  height: fit-content;
  position: sticky;
  top: 100px;
}

.navegacion-ayuda h3 {
  color: #292E4B;
  margin-bottom: 20px;
  font-size: 1.2rem;
}

.navegacion-ayuda ul {
  list-style: none;
  padding: 0;
}

.navegacion-ayuda li {
  padding: 12px 15px;
  margin-bottom: 8px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 10px;
}

.navegacion-ayuda li:hover {
  background: #f0f2f5;
  color: #292E4B;
}

.navegacion-ayuda li.activa {
  background: #292E4B;
  color: white;
}

.navegacion-ayuda li i {
  width: 16px;
  text-align: center;
}

/* Secciones de Contenido */
.seccion-ayuda {
  background: white;
  border-radius: 12px;
  padding: 30px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  margin-bottom: 30px;
}

.seccion-ayuda h2 {
  color: #292E4B;
  margin-bottom: 25px;
  font-size: 1.8rem;
  display: flex;
  align-items: center;
  gap: 10px;
}

/* FAQ */
.faq-grid {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.faq-item {
  border: 1px solid #e9ecef;
  border-radius: 8px;
  overflow: hidden;
  transition: all 0.3s;
}

.faq-item:hover {
  border-color: #292E4B;
}

.faq-pregunta {
  padding: 20px;
  background: #f8f9fa;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: center;
  transition: background 0.3s;
}

.faq-pregunta:hover {
  background: #e9ecef;
}

.faq-pregunta h3 {
  margin: 0;
  font-size: 1.1rem;
  color: #292E4B;
}

.faq-icono {
  font-size: 1.5rem;
  font-weight: bold;
  color: #292E4B;
}

.faq-respuesta {
  padding: 20px;
  background: white;
  border-top: 1px solid #e9ecef;
  line-height: 1.6;
}

/* Guía de Tallas */
.tabs-tallas {
  display: flex;
  gap: 10px;
  margin-bottom: 25px;
  border-bottom: 2px solid #e9ecef;
}

.tab-talla {
  padding: 12px 25px;
  background: none;
  border: none;
  border-bottom: 3px solid transparent;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  gap: 8px;
}

.tab-talla.activa {
  color: #292E4B;
  border-bottom-color: #292E4B;
}

.tab-talla:hover {
  color: #292E4B;
}

.tabla-tallas table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 20px;
}

.tabla-tallas th,
.tabla-tallas td {
  padding: 12px 15px;
  text-align: center;
  border: 1px solid #e9ecef;
}

.tabla-tallas th {
  background: #292E4B;
  color: white;
  font-weight: 600;
}

.tabla-tallas tr:nth-child(even) {
  background: #f8f9fa;
}

/* Envíos */
.paso-envio {
  display: flex;
  align-items: flex-start;
  gap: 20px;
  margin-bottom: 25px;
  padding: 20px;
  background: #f8f9fa;
  border-radius: 8px;
  transition: transform 0.3s;
}

.paso-envio:hover {
  transform: translateX(5px);
}

.numero-paso {
  background: #292E4B;
  color: white;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  flex-shrink: 0;
}

.tiempo-envio {
  background: #00c853;
  color: white;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.9rem;
  font-weight: 500;
}

.zonas-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  margin-top: 20px;
}

.zona-item {
  background: #f8f9fa;
  padding: 20px;
  border-radius: 8px;
  text-align: center;
  transition: transform 0.3s;
}

.zona-item:hover {
  transform: translateY(-5px);
}

.zona-item h4 {
  color: #292E4B;
  margin-bottom: 10px;
}

.costo {
  background: #292E4B;
  color: white;
  padding: 8px 16px;
  border-radius: 20px;
  font-weight: bold;
}

/* Devoluciones */
.paso-devolucion {
  display: flex;
  align-items: flex-start;
  gap: 20px;
  margin-bottom: 20px;
  padding: 15px;
  background: #f8f9fa;
  border-radius: 8px;
}

.icono-paso {
  font-size: 1.5rem;
  flex-shrink: 0;
}

.condiciones-devolucion ul {
  padding-left: 20px;
}

.condiciones-devolucion li {
  margin-bottom: 8px;
  color: #555;
}

/* Contacto */
.canales-contacto {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  margin-bottom: 40px;
}

.canal {
  display: flex;
  align-items: flex-start;
  gap: 15px;
  padding: 20px;
  background: #f8f9fa;
  border-radius: 8px;
  transition: transform 0.3s;
}

.canal:hover {
  transform: translateY(-3px);
}

.icono-canal {
  font-size: 1.8rem;
  flex-shrink: 0;
}

.horario {
  color: #666;
  font-size: 0.9rem;
}

.formulario-contacto {
  background: #f8f9fa;
  padding: 30px;
  border-radius: 8px;
}

.campo-formulario {
  margin-bottom: 20px;
}

.campo-formulario label {
  display: block;
  margin-bottom: 8px;
  font-weight: 500;
  color: #292E4B;
}

.campo-formulario input,
.campo-formulario select,
.campo-formulario textarea {
  width: 100%;
  padding: 12px 15px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 1rem;
  transition: border 0.3s;
}

.campo-formulario input:focus,
.campo-formulario select:focus,
.campo-formulario textarea:focus {
  outline: none;
  border-color: #292E4B;
}

.btn-enviar {
  background: #292E4B;
  color: white;
  border: none;
  padding: 15px 30px;
  border-radius: 6px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.3s;
}

.btn-enviar:hover {
  background: #3a4166;
}

/* 🔹 RESULTADOS DE BÚSQUEDA MEJORADOS */
.resultados-busqueda {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.resultado-item {
  padding: 20px;
  border: 1px solid #e9ecef;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s;
  background: #f8f9fa;
}

.resultado-item:hover {
  background: white;
  border-color: #292E4B;
  transform: translateY(-2px);
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
}

.resultado-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}

.resultado-header h3 {
  margin: 0;
  color: #292E4B;
  font-size: 1.2rem;
}

.categoria-resultado {
  background: #292E4B;
  color: white;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 500;
}

.resultado-puntos {
  margin-top: 10px;
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.punto {
  color: #666;
  font-size: 0.9rem;
}

.sin-resultados {
  text-align: center;
  padding: 60px 40px;
  color: #666;
}

.sin-resultados i {
  margin-bottom: 20px;
  color: #ccc;
}

.btn-limpiar {
  background: #292E4B;
  color: white;
  border: none;
  padding: 12px 25px;
  border-radius: 6px;
  cursor: pointer;
  margin-top: 15px;
  transition: background 0.3s;
}

.btn-limpiar:hover {
  background: #3a4166;
}

/* Chat Flotante */
.chat-flotante {
  position: fixed;
  bottom: 30px;
  right: 30px;
  width: 350px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 5px 25px rgba(0,0,0,0.15);
  z-index: 1000;
  transition: all 0.3s;
}

.chat-flotante.minimizado {
  width: 250px;
}

.chat-header {
  background: #292E4B;
  color: white;
  padding: 15px 20px;
  border-radius: 12px 12px 0 0;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.btn-minimizar {
  background: none;
  border: none;
  color: white;
  font-size: 1.2rem;
  cursor: pointer;
}

.chat-contenido {
  padding: 20px;
}

.mensajes-chat {
  height: 200px;
  overflow-y: auto;
  margin-bottom: 15px;
}

.mensaje {
  padding: 10px 15px;
  border-radius: 8px;
  margin-bottom: 10px;
  max-width: 80%;
}

.mensaje-sistema {
  background: #f0f2f5;
  color: #333;
}

.input-chat {
  display: flex;
  gap: 0;
}

.input-chat input {
  flex: 1;
  padding: 12px 15px;
  border: 1px solid #ddd;
  border-radius: 8px 0 0 8px;
  font-size: 0.9rem;
}

.input-chat button {
  background: #292E4B;
  color: white;
  border: none;
  padding: 12px 20px;
  border-radius: 0 8px 8px 0;
  cursor: pointer;
}

/* Responsive */
@media (max-width: 768px) {
  .categorias-ayuda {
    grid-template-columns: 1fr;
  }
  
  .navegacion-ayuda {
    position: static;
  }
  
  .titulo-ayuda {
    font-size: 2.5rem;
  }
  
  .chat-flotante {
    width: 300px;
    right: 15px;
    bottom: 15px;
  }
  
  .tabs-tallas {
    flex-direction: column;
  }
  
  .tabla-tallas {
    overflow-x: auto;
  }
  
  .busquedas-rapidas {
    flex-direction: column;
    gap: 8px;
  }
}

@media (max-width: 480px) {
  .hero-ayuda {
    padding: 60px 15px;
  }
  
  .contenido-ayuda {
    padding: 20px 15px;
  }
  
  .seccion-ayuda {
    padding: 20px;
  }
  
  .chat-flotante {
    width: calc(100vw - 30px);
    right: 15px;
  }
  
  .resultado-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
}
</style>