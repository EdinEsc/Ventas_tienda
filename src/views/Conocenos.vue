<template>
  <div>
    <h1>Conócenos</h1>
    <p>Explora nuestra historia y misión.</p>
    <router-link to="/conocenos/nosotros">Nosotros</router-link> |
    <router-link to="/conocenos/respaldo">Respaldo</router-link> |
    <router-link to="/conocenos/testimonios">Testimonios</router-link>
    <router-view></router-view>
  </div>
</template>

<script>
export default { name: "Conocenos" };
</script>
