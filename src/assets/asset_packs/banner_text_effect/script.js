/*********
 * Banner Text Effect Script
 * Provides glitch text animation with delayed fade-in
 */

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', () => {
  console.log('Banner text effect initialized');

  // Add any additional event listeners or initialization here
  const spans = document.querySelectorAll('span');

  spans.forEach((span, index) => {
    // Add hover effects or additional interactions if needed
    span.addEventListener('mouseenter', () => {
      span.style.transform = 'scale(1.05)';
      span.style.transition = 'transform 0.2s ease';
    });

    span.addEventListener('mouseleave', () => {
      span.style.transform = 'scale(1)';
    });
  });
});

// Export for module usage if needed
export function initBannerTextEffect() {
  console.log('Banner text effect module loaded');
}
