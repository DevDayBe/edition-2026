// Le site est une application monopage : GTM ne voit que le premier chargement.
// On signale chaque navigation interne dans le dataLayer (événement « page_view »),
// GTM n'ayant pas besoin de le faire pour la toute première page.
import {track} from '@site/src/utils/track';

let lastTitle = typeof document !== 'undefined' ? document.title : '';

export function onRouteDidUpdate({location, previousLocation}) {
  if (!previousLocation || location.pathname === previousLocation.pathname) return;
  // Le titre du document est mis à jour un peu après le changement de route :
  // on attend qu'il change (au plus 1,5 s) avant d'envoyer la vue.
  let tries = 0;
  const send = () => {
    if (document.title === lastTitle && tries++ < 15) return setTimeout(send, 100);
    lastTitle = document.title;
    track('page_view', {
      page_location: window.location.href,
      page_path: location.pathname,
      page_title: document.title,
    });
  };
  send();
}
