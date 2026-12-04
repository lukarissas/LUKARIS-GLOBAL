import React, { useRef, useState } from 'react';

export default function DemoForm({ privacyUrl, product, whatsappUrl }) {
  const request = useRef({ id: null, fingerprint: '' });
  const [state, setState] = useState({ pending: false, text: '', error: false });

  async function submit(event) {
    event.preventDefault();
    if (state.pending || !product) return;
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setState({ pending: true, text: '', error: false });
    try {
      const fingerprint = JSON.stringify(data);
      if (request.current.fingerprint !== fingerprint) {
        request.current = { id: crypto.randomUUID(), fingerprint };
      }
      const response = await fetch('/api/demo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, id: request.current.id, authorized: data.authorized === 'on' }),
      });
      const result = await response.json();
      if (!response.ok || result.ok !== true) throw new Error(result.error ?? 'No pudimos guardar la solicitud.');
      form.reset();
      request.current = { id: null, fingerprint: '' };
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
      <input type="hidden" name="product" value={product} />
      <div hidden><label>Sitio web<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <label className="demo-consent"><input type="checkbox" name="authorized" required /><span>Autorizo el tratamiento de mi nombre, empresa, correo y producto de interés para responder y hacer seguimiento a esta solicitud. <a href={privacyUrl}>Privacidad</a></span></label>
      {!product && <p>Elige un producto arriba para enviar el formulario.</p>}
      <button className="button primary" type="submit" disabled={!product}>{state.pending ? 'Enviando…' : 'Enviar solicitud'}</button>
    </fieldset>
    <p role={state.error ? 'alert' : 'status'}>{state.text}</p>
    {state.error && whatsappUrl && <a href={whatsappUrl}>Continuar por WhatsApp</a>}
  </form>;
}
