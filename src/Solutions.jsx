import React, { useState } from 'react';
import ServiceImage from './ServiceImage';


const objectives = [
  ['Organizar citas y clientes', 'lk-one', 'Centraliza agenda, clientes, servicios y equipo con LK ONE.'],
  ['Controlar ventas y caja', 'lk-pos', 'Registra ventas, inventario y movimientos de caja con LK POS.'],
  ['Recibir pedidos por QR', 'lk-order', 'Conecta el menú y los pedidos con las estaciones de preparación usando LK ORDER.'],
  ['Premiar a clientes frecuentes', 'lk-loyalty', 'Configura puntos y recompensas para tus clientes con LK LOYALTY.'],
  ['Gestionar catálogo y pedidos', 'lk-commerce', 'Organiza productos, existencias y pedidos con LK COMMERCE.'],
  ['Crear un sistema propio', '', 'Diseña pantallas, módulos e integraciones para los procesos de tu negocio.'],
];

const scopes = ['Punto de venta y caja', 'Catálogo y pedidos', 'Inventario e insumos', 'Sucursales y roles', 'Reportes', 'Integraciones'];

export function SolutionFinder({ base }) {
  const [selected, setSelected] = useState(0);
  const [, slug, explanation] = objectives[selected];
  const url = slug ? base + 'productos/' + slug + '/' : base + 'proyectos-personalizados/';
  return <section className="wrap section" id="selector" aria-labelledby="finder-title">
    <h2 id="finder-title">Encuentra tu solución</h2>
    <div className="solution-finder">
      <div className="choice-list" role="group" aria-label="Objetivo para tu negocio">
        {objectives.map(([label], index) => <button type="button" className="button secondary" aria-pressed={selected === index}
          key={label} onClick={() => setSelected(index)}>{label}</button>)}
      </div>
      <article className="card solution-result" key={selected}>
        <p aria-live="polite">{explanation}</p>
        <a className="button primary" href={url}>Ver solución</a>
      </article>
    </div>
  </section>;
}

export function CustomOffer({ base }) {
  return <article className="card custom-offer">
    <ServiceImage service="personalizados" />
    <div><p className="eyebrow">Desarrollo a medida</p><h3>Sistemas personalizados</h3>
      <p>Integra ventas, catálogo, inventario y reportes en una herramienta adaptada a tu marca y a la forma en que trabaja tu equipo.</p></div>
    <a className="button secondary" href={base + 'proyectos-personalizados/'}>Explorar proyectos personalizados</a>
  </article>;
}

export function CustomProject({ base, whatsappLink }) {
  const [selected, setSelected] = useState([]);
  function toggle(scope) {
    setSelected(current => current.includes(scope) ? current.filter(item => item !== scope) : [...current, scope]);
  }
  const message = 'Hola, quiero conversar sobre un sistema personalizado para mi negocio.' +
    (selected.length ? ' Me interesan estos módulos: ' + selected.join(', ') + '.' : '');
  return <main id="contenido">
    <section className="wrap product-intro service-intro">
      <div><p className="eyebrow">Desarrollo a medida</p>
      <h1>Sistemas personalizados</h1>
      <p className="intro">Si tu operación necesita un flujo propio, diseñamos contigo las pantallas, permisos y módulos que necesita tu equipo.</p>
      <a className="button primary" href="#alcance">Definir mi proyecto</a></div>
      <ServiceImage service="personalizados" />
    </section>
    <section className="wrap section">
      <h2>Un sistema para una barra de granizados</h2>
      <div className="use-cases">
        <article className="card use-case"><h3>Venta desde caja</h3><p>Catálogo visual de sabores y tamaños para armar pedidos desde el celular o el computador.</p></article>
        <article className="card use-case"><h3>Control de la operación</h3><p>Insumos, ventas y sucursales en una interfaz adaptada a la identidad del negocio.</p></article>
      </div>
    </section>
    <section className="wrap section" id="alcance">
      <h2>¿Qué necesitas incluir?</h2>
      <div className="solution-finder">
        <div className="choice-list" role="group" aria-label="Módulos del proyecto">
          {scopes.map(scope => <button type="button" className="button secondary" key={scope}
            aria-pressed={selected.includes(scope)} onClick={() => toggle(scope)}>{scope}</button>)}
        </div>
        <article className="card solution-result">
          <h3>Resumen del proyecto</h3>
          <p aria-live="polite">{selected.length ? selected.join(' · ') : 'Selecciona los módulos que te gustaría discutir.'}</p>
          <p>Al continuar, WhatsApp abrirá un mensaje con tu selección. Tú decides si lo envías.</p>
          <a className="button primary" href={whatsappLink(message) || base + '#contacto'}>Conversar por WhatsApp</a>
          <a href={base + 'legal/privacidad/'}>Cómo tratamos tus datos</a>
        </article>
      </div>
    </section>
    <section className="wrap section">
      <h2>Cómo trabajamos contigo</h2>
      <div className="faq">
        <details><summary>¿Cómo definimos el alcance?</summary><p>Revisamos tus procesos, usuarios, sedes, módulos y herramientas actuales. Con esa información acordamos qué debe resolver el sistema.</p></details>
        <details><summary>¿Puedo ver el flujo antes de decidir?</summary><p>Podemos preparar una demostración o prototipo según el alcance que acordemos para revisar pantallas, roles y pasos de operación.</p></details>
        <details><summary>¿Cómo se acuerdan las entregas?</summary><p>La propuesta detalla las etapas, criterios de aceptación, integraciones, soporte y responsabilidades antes de iniciar.</p></details>
      </div>
    </section>
  </main>;
}
