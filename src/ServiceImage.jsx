import React from 'react';

const examples = {
  'lk-one': {
    title: 'Agenda', metric: 'Citas de hoy', value: '8',
    columns: ['Hora', 'Servicio', 'Estado'],
    rows: [['09:00', 'Corte y peinado', 'Confirmada'], ['10:30', 'Masaje relajante', 'En atención'], ['12:00', 'Facial', 'Pendiente']],
  },
  'lk-pos': {
    title: 'Caja', metric: 'Total de la venta', value: 'COP 24.000',
    columns: ['Producto', 'Cant.', 'Importe'],
    rows: [['Café frío', '2', 'COP 16.000'], ['Croissant', '1', 'COP 8.000'], ['Pago', 'Tarjeta', 'Aprobado']],
  },
  'lk-order': {
    title: 'Pedidos en cocina', metric: 'Pedidos abiertos', value: '3',
    columns: ['Mesa', 'Pedido', 'Estado'],
    rows: [['Mesa 04', 'Hamburguesa', 'Recibido'], ['Mesa 06', 'Papas y bebidas', 'En preparación'], ['Mesa 09', 'Ensalada', 'Listo']],
  },
  'lk-loyalty': {
    title: 'Puntos y recompensas', metric: 'Saldo del cliente', value: '240 puntos',
    columns: ['Movimiento', 'Puntos', 'Estado'],
    rows: [['Compra', '+80', 'Acumulados'], ['Cupón', '−100', 'Canjeado'], ['Bebida gratis', '200', 'Disponible']],
  },
  'lk-commerce': {
    title: 'Catálogo y pedidos', metric: 'Pedidos por preparar', value: '4',
    columns: ['Pedido', 'Artículo', 'Estado'],
    rows: [['#1042', 'Bolso lona', 'Pagado'], ['#1043', 'Botella térmica', 'En preparación'], ['#1044', 'Libreta', 'Enviado']],
  },
  personalizados: {
    title: 'Caja de granizados', metric: 'Pedido actual', value: '2 bebidas',
    columns: ['Sabor', 'Tamaño', 'Estado'],
    rows: [['Maracuyá', 'Grande', 'En pedido'], ['Frutos rojos', 'Mediano', 'En pedido'], ['Caja', 'Turno tarde', 'Abierta']],
  },
};

export default function ServiceImage({ service }) {
  const { title, metric, value, columns, rows } = examples[service];

  return <figure className="service-image" aria-label={'Ejemplo de funcionamiento: ' + title}>
    <figcaption><strong>{title}</strong><small>Vista ilustrativa</small></figcaption>
    <div className="service-metric"><small>{metric}</small><strong>{value}</strong></div>
    <table>
      <thead><tr>{columns.map(column => <th key={column} scope="col">{column}</th>)}</tr></thead>
      <tbody>{rows.map(([label, detail, status]) => <tr key={label}>
        <td>{label}</td><td>{detail}</td><td><span>{status}</span></td>
      </tr>)}</tbody>
    </table>
  </figure>;
}
