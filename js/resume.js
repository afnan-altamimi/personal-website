/* Printable resume: rendered from the same content as the site. */
import { ui } from './content.js?v=3.2';
import { resume } from './render.js?v=3.2';
const root = document.documentElement, $ = s => document.querySelector(s);
let lang = root.lang === 'ar' ? 'ar' : 'en';
function render() {
  const t = ui[lang];
  root.lang = lang; root.dir = lang === 'ar' ? 'rtl' : 'ltr';
  $('#r').innerHTML = resume(lang);
  $('#back').textContent = t.backToSite; $('#pr').textContent = t.print;
  $('#lg').textContent = t.lang; $('#lg').lang = t.langCode;
  document.title = lang === 'ar' ? 'السيرة الذاتية — أفنان التميمي' : 'Resume — Afnan Altamimi';
}
$('#lg').addEventListener('click', () => { lang = lang === 'en' ? 'ar' : 'en'; try { localStorage.setItem('aa-lang', lang); } catch (e) {} history.replaceState(null, '', lang === 'ar' ? '#ar' : '#en'); render(); });
$('#pr').addEventListener('click', () => window.print());
render();
