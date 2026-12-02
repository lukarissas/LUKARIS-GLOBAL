import React, { useRef, useState } from 'react';
import { products, productSlug } from './content';

export default function DemoForm({ privacyUrl }) {
  const requestId = useRef(null);
  const [state, setState] = useState({ pending: false, text: '', error: false });

  async function submit(event) {
    event.preventDefault();
    if (state.pending) return;
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    requestId.current ??= crypto.randomUUID();
    setState({ pending: true, text: '', error: false });
    try {
      const response = await fetch('/api/demo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, id: requestId.current, authorized: data.authorized === 'on' }),
      });
      const result = await response.json();
      if (!response.ok || result.ok !== true) throw new Error(result.error ?? 'No pudimos guardar la solicitud.');
      form.reset();
      requestId.current = null;
      setState({ pending: false, text: 'Recibimos tu solicitud de demo.', error: false });
    } catch (error) {
      setState({ pending: false, text: error instanceof SyntaxError || error instanceof TypeError
        ? 'El formulario está temporalmente indisponible. Puedes escribirnos por WhatsApp.'
        : error.message, error: true });
    }
  }

  return <form className="demo-form card" onSubmit={submit}>
    <h3>Solicita una demo</h3>
    <fieldset disabled={state.pending}>
      <label>Nombre<input name="name" autoComplete="name" required minLength={2} maxLength={100} /></label>
      <label>Empresa<input name="company" autoComplete="organization" required minLength={2} maxLength={120} /></label>
      <label>Correo<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
      <label>Producto<select name="product" required defaultValue="">
        <option value="" disabled>Selecciona un producto</option>
        {products.map((product) => <option key={product.name} value={productSlug(product)}>{product.name}</option>)}
      </select></label>
      <div hidden><label>Sitio web<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <label className="demo-consent"><input type="checkbox" name="authorized" required /><span>Autorizo el tratamiento de mi nombre, empresa, correo y producto de interés para responder y hacer seguimiento a esta solicitud. <a href={privacyUrl}>Privacidad</a></span></label>
      <button className="button primary" type="submit">{state.pending ? 'Enviando…' : 'Enviar solicitud'}</button>
    </fieldset>
    <p role={state.error ? 'alert' : 'status'}>{state.text}</p>
  </form>;
}
