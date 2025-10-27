// Import styles
import './css/main.scss';

// Anti-FOUC : Révéler le contenu une fois les styles chargés
document.addEventListener('DOMContentLoaded', () => {
  // Attendre que les styles soient appliqués
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      document.body.classList.add('loaded');
    });
  });
});

// Délai de sécurité au cas où DOMContentLoaded ne se déclenche pas
setTimeout(() => {
  document.body.classList.add('loaded');
}, 100);