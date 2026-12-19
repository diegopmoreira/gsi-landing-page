// Only the production domain should send Meta events.
if (location.hostname === 'gsi.drayallanaarruda.com.br') {
    !function(f,b,e,v,n,t,s)
    {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};
    if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
    n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t,s)}(window, document,'script',
    'https://connect.facebook.net/en_US/fbevents.js');

    // ID do pixel do Facebook configurado
    fbq('init', '1237597614008554');
    fbq('track', 'PageView');
  const offer = document.getElementById('checkout');
  if ('IntersectionObserver' in window) {
    const views = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      window.fbq('track', 'ViewContent', {content_name: 'Oferta GSI'});
      views.disconnect();
    });
    views.observe(offer.querySelector('.price'));
  }
  document.querySelector('[data-buy]').addEventListener('click', () => {
    window.fbq('trackCustom', 'CheckoutClick', {content_name: 'GSI', value: 147, currency: 'BRL'});
  });
}

const bar = document.querySelector('.bar');
function updateBar() {
  const hero = document.querySelector('.hero').getBoundingClientRect();
  const offer = document.getElementById('checkout').getBoundingClientRect();
  bar.hidden = hero.bottom > 0 || offer.top < window.innerHeight;
}
window.addEventListener('scroll', updateBar, {passive: true});
window.addEventListener('resize', updateBar);
updateBar();
