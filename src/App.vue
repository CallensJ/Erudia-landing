<!-- App.vue — Composant racine
     Site débranché de la chaîne de production (imprévus sur le dev de la v2, 2026-09-22).
     Remplace temporairement tout le site par un message statique, indépendant du router,
     du header/footer et des modales — même logique que /maintenance côté app quizzly. -->
<template>
  <main class="construction">
    <div class="card">
      <p class="lang-label">Français</p>
      <h1>Projet en construction.</h1>
      <p>Nous revenons très bientôt.</p>
      <hr class="divider" />
      <p class="lang-label">English</p>
      <h1>Under construction.</h1>
      <p>We'll be back very soon.</p>
    </div>
  </main>
</template>

<style scoped>
.construction {
  min-height: 100dvh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  font-family: 'Nunito', system-ui, sans-serif;
}
.card {
  background: white;
  border-radius: 24px;
  padding: 2.5rem 2rem;
  max-width: 420px;
  width: 100%;
  text-align: center;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);
}
h1 {
  font-size: 1.5rem;
  font-weight: 800;
  color: #1a1a2e;
  margin-bottom: 0.75rem;
}
p {
  font-size: 1rem;
  color: #64748b;
  line-height: 1.6;
  margin-bottom: 1rem;
}
.divider {
  border: none;
  border-top: 1px solid #e2e8f0;
  margin: 1.25rem 0;
}
.lang-label {
  font-size: 0.75rem;
  font-weight: 700;
  color: #667eea;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-bottom: 0.5rem;
}
</style>
