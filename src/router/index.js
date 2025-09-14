import { createRouter, createWebHistory } from "vue-router";

import Inicio from "../views/Inicio.vue";
import Conocenos from "../views/Conocenos.vue";
import Nosotros from "../views/Nosotros.vue";
import Respaldo from "../views/Respaldo.vue";
import Testimonios from "../views/Testimonios.vue";
import Proyectos from "../views/Proyectos.vue";
import Sostenibilidad from "../views/Sostenibilidad.vue";
import ResponsabilidadSocial from "../views/ResponsabilidadSocial.vue";
import MedioAmbiente from "../views/MedioAmbiente.vue";
import Blog from "../views/Blog.vue";
import Contacto from "../views/Contacto.vue";
import MapaLotes from "../views/MapaLotes.vue";

const routes = [
  { path: "/", component: Inicio },
  { path: "/conocenos", component: Conocenos, children: [
      { path: "nosotros", component: Nosotros },
      { path: "respaldo", component: Respaldo },
      { path: "testimonios", component: Testimonios },
  ]},
  { path: "/proyectos", component: Proyectos },
  { path: "/testimonios", component: Testimonios },
  { path: "/sostenibilidad", component: Sostenibilidad, children: [
      { path: "responsabilidad-social", component: ResponsabilidadSocial },
      { path: "sostenibilidad", component: Sostenibilidad },
      { path: "medio-ambiente", component: MedioAmbiente },
  ]},
  { path: "/blog", component: Blog },
  { path: "/contacto", component: Contacto },
  { path: "/mapa-lotes", component: MapaLotes },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
