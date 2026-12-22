import React, { useEffect, useState } from 'react';

const endpoint = '/api/wompi';
const storageKey = 'lukaris-wompi-sandbox';
const pesos = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', currencyDisplay: 'code', maximumFractionDigits: 0 });

let widgetLoading;

function loadWidget() {
  if (typeof window.WidgetCheckout === 'function') return Promise.resolve();
  if (widgetLoading) return widgetLoading;
  widgetLoading = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://checkout.wompi.co/widget.js';
    const timeout = window.setTimeout(fail, 12000);

    function fail() {
      window.clearTimeout(timeout);
      script.remove();
      reject(new Error('No pudimos cargar Wompi. Intenta de nuevo.'));
    }

    script.onload = () => {
      window.clearTimeout(timeout);
      if (typeof window.WidgetCheckout === 'function') resolve();
      else fail();
    };
    script.onerror = fail;
    document.head.append(script);
  }).catch(error => {
    widgetLoading = null;
    throw error;
  });
  return widgetLoading;
}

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
  const [transactionId, setTransactionId] = useState(null);
  const [status, setStatus] = useState(null);
  const [checking, setChecking] = useState(false);

  async function prepare() {
    setPending(true);
    setError('');
    try {
      const [quote] = await Promise.all([
        requestWompi({ action: 'checkout', product, plan, period }),
        loadWidget(),
      ]);
      setPayment(quote);
    } catch (exception) {
      setError(exception.message);
    } finally {
      setPending(false);
    }
  }

  async function checkStatus(id) {
    setChecking(true);
    setError('');
    try {
      const verified = await requestWompi({
        action: 'status', id, reference: payment.reference, amount: payment.amount,
      });
      setStatus(verified.status);
    } catch (exception) {
      setError(exception.message);
    } finally {
      setChecking(false);
    }
  }

  function openWompi() {
    setError('');
    if (Date.parse(payment.widget.expirationTime) <= Date.now()) {
      setPayment(null);
      setError('El total de prueba venció. Genera uno nuevo.');
      return;
    }
    try {
      sessionStorage.setItem(storageKey, JSON.stringify({
        reference: payment.reference,
        amount: payment.amount,
      }));
    } catch {
      setError('No pudimos guardar la referencia. Habilita el almacenamiento de esta pestaña e intenta de nuevo.');
      return;
    }
    try {
      const checkout = new window.WidgetCheckout(payment.widget);
      checkout.open(result => {
        const id = result?.transaction?.id;
        if (!id) return;
        setTransactionId(id);
        checkStatus(id);
      });
    } catch {
      setError('No pudimos abrir Wompi. Intenta de nuevo.');
    }
  }

  return <div className="actions">
    {payment ? <>
      <p>Total de prueba: {pesos.format(payment.amount / 100)}</p>
      {transactionId ? <>
        <p role="status">{checking ? 'Consultando el pago de prueba…' : Object.hasOwn(statusLabels, status)
          ? statusLabels[status]
          : 'Estado aún por confirmar.'}</p>
        {(!status || status === 'PENDING') && <button type="button" className="button secondary"
          disabled={checking} onClick={() => checkStatus(transactionId)}>Consultar estado</button>}
        {['DECLINED', 'VOIDED', 'ERROR'].includes(status) && <button type="button" className="button secondary"
          onClick={() => { setPayment(null); setTransactionId(null); setStatus(null); }}>Iniciar otro pago</button>}
      </> : <button type="button" className="button primary" onClick={openWompi}>Abrir pago de prueba</button>}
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
