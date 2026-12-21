import { createElement } from 'lwc';
import SilicaDemo from 'c/silicaDemo';

const el = createElement('c-silica-demo', { is: SilicaDemo });
document.querySelector('#root').appendChild(el);
