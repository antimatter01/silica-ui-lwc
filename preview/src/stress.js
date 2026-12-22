// Entry for the stress and security test page (tools/stress/run.mjs drives it).
import '@lwc/synthetic-shadow';
import { createElement } from 'lwc';
import Accordion from 'c/silicaAccordion';
import Banner from 'c/silicaBanner';
import Backdrop from 'c/silicaBackdrop';
import BundleBuilder from 'c/silicaBundleBuilder';
import Carousel from 'c/silicaCarousel';
import CartItem from 'c/silicaCartItem';
import CaseThread from 'c/silicaCaseThread';
import Datatable from 'c/silicaDatatable';
import DegreeMap from 'c/silicaDegreeMap';
import FacetFilter from 'c/silicaFacetFilter';
import FlightPlanner from 'c/silicaFlightPlanner';
import Input from 'c/silicaInput';
import KeyReveal from 'c/silicaKeyReveal';
import Lettering from 'c/silicaLettering';
import LiquidList from 'c/silicaLiquidList';
import Modal from 'c/silicaModal';
import Paginator from 'c/silicaPaginator';
import Panel from 'c/silicaPanel';
import ProductCard from 'c/silicaProductCard';
import QuickOrder from 'c/silicaQuickOrder';
import Reveal from 'c/silicaReveal';
import Scene from 'c/silicaScene';
import SearchBar from 'c/silicaSearchBar';
import SlaTimer from 'c/silicaSlaTimer';
import Stat from 'c/silicaStat';
import Toast from 'c/silicaToast';
import VariantPicker from 'c/silicaVariantPicker';
import StressParent from './stressParent/stressParent.js';
import * as utils from 'c/silicaUtils';

const C = {
    accordion: Accordion, banner: Banner, backdrop: Backdrop, 'bundle-builder': BundleBuilder, carousel: Carousel,
    'cart-item': CartItem, 'case-thread': CaseThread, datatable: Datatable, 'degree-map': DegreeMap,
    'facet-filter': FacetFilter, 'flight-planner': FlightPlanner, input: Input, 'key-reveal': KeyReveal,
    lettering: Lettering, 'liquid-list': LiquidList, modal: Modal, paginator: Paginator, panel: Panel,
    'product-card': ProductCard, 'quick-order': QuickOrder, reveal: Reveal, scene: Scene, 'search-bar': SearchBar,
    'sla-timer': SlaTimer, stat: Stat, toast: Toast, 'variant-picker': VariantPicker, 'stress-parent': StressParent
};
window.make = (name, props) => Object.assign(createElement(`c-silica-${name}`, { is: C[name] }), props);
window.names = Object.keys(C);
window.utils = utils;
