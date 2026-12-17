import React, { useEffect, useState } from 'react';

const endpoint = '/api/wompi';
const storageKey = 'lukaris-wompi-sandbox';
const pesos = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', currencyDisplay: 'code', maximumFractionDigits: 0 });

async function requestWompi(input) {
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.error || 'El pago de prueba está indisponible.');
  return result;
}

export function useWompiSandbox() {
  const [enabled, setEnabled] = useState(false);
  useEffect(() => {
    fetch(endpoint).then(response => response.ok ? response.json() : null)
      .then(result => setEnabled(result?.enabled === true)).catch(() => {});
  }, []);
  return enabled;
}

export function WompiCheckout({ product, plan, period }) {
  const [payment, setPayment] = useState(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');

  async function prepare() {
    setPending(true);
    setError('');
    try {
      setPayment(await requestWompi({ action: 'checkout', product, plan, period }));
    } catch (exception) {
      setError(exception.message);
    } finally {
      setPending(false);
    }
  }

  function continueToWompi() {
    try {
      sessionStorage.setItem(storageKey, JSON.stringify({ reference: payment.reference, amount: payment.amount }));
      window.location.assign(payment.url);
    } catch {
      setError('Activa el almacenamiento de sesión para verificar tu pago al regresar.');
    }
  }

  return <div className="actions">
    {payment ? <>
      <p>Total de prueba: {pesos.format(payment.amount / 100)}</p>
      <button type="button" className="button primary" onClick={continueToWompi}>Continuar a Wompi</button>
    </> : <button type="button" className="button secondary" disabled={pending} onClick={prepare}>
      {pending ? 'Calculando total…' : 'Probar pago con Wompi'}
    </button>}
    {error && <p role="alert">{error}</p>}
  </div>;
}

const statusLabels = {
  APPROVED: 'Pago de prueba aprobado.',
  DECLINED: 'Pago de prueba rechazado.',
  VOIDED: 'Pago de prueba anulado.',
  ERROR: 'Wompi reportó un error en el pago de prueba.',
  PENDING: 'El pago de prueba está pendiente de confirmación.',
};

export function WompiResult() {
  const id = new URLSearchParams(window.location.search).get('id');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(Boolean(id));
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    if (!id) return;
    let current = true;
    async function check() {
      try {
        const payment = JSON.parse(sessionStorage.getItem(storageKey));
        if (!payment) throw new Error('Abre el resultado en la misma pestaña donde iniciaste el pago.');
        const { status } = await requestWompi({ ...payment, id, action: 'status' });
        if (current) setMessage(Object.hasOwn(statusLabels, status) ? statusLabels[status] : 'Estado aún por confirmar.');
      } catch (exception) {
        if (current) setMessage(exception.message);
      } finally {
        if (current) setLoading(false);
      }
    }
    check();
    return () => { current = false; };
  }, [id, attempt]);

  if (!id) return null;
  return <div className="card">
    <p role="status">{loading ? 'Consultando el pago de prueba…' : message}</p>
    <button type="button" className="button secondary" disabled={loading} onClick={() => {
      setLoading(true);
      setAttempt(value => value + 1);
    }}>Consultar estado</button>
  </div>;
}
