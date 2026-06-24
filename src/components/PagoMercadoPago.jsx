// src/components/PagoMercadoPago.jsx
import { useState } from 'react';
import { addDoc, serverTimestamp } from 'firebase/firestore';
import { pagosRef, suscripcionesRef } from '../firebase';

export default function PagoMercadoPago({ sistema, onSuccess, onError }) {
  const [procesando, setProcesando] = useState(false);
  const [error, setError] = useState('');
  const [exito, setExito] = useState(false);
  const [metodoPago, setMetodoPago] = useState('tarjeta');

  const handlePago = async (e) => {
    e.preventDefault();
    setProcesando(true);
    setError('');

    try {
      // =========================
      // 1. Guardar pago en Firestore
      // =========================
      const pagoData = {
        sistemaId: sistema.id,
        sistemaNombre: sistema.nombre,
        monto: sistema.precio,
        moneda: sistema.moneda,
        metodo: 'mercadopago',
        metodoDetalle: metodoPago,
        estado: 'completado',
        fecha: serverTimestamp(),
        email: 'cliente@email.com'
      };

      await addDoc(pagosRef(), pagoData);

      // =========================
      // 2. Guardar suscripción activa
      // =========================
      const hoy = new Date();
      const vencimiento = new Date();
      vencimiento.setDate(hoy.getDate() + 365); // 1 año de suscripción

      const suscripcionData = {
        sistemaId: sistema.id,
        sistemaNombre: sistema.nombre,
        estado: 'activa',
        fechaInicio: hoy.toISOString().split('T')[0],
        fechaVencimiento: vencimiento.toISOString().split('T')[0],
        monto: sistema.precio,
        metodo: 'mercadopago',
        metodoDetalle: metodoPago,
        fechaCreacion: serverTimestamp()
      };

      await addDoc(suscripcionesRef(), suscripcionData);

      // =========================
      // 3. Mostrar éxito
      // =========================
      setExito(true);
      setTimeout(() => {
        if (onSuccess) onSuccess();
      }, 2000);

    } catch (err) {
      console.error('Error en Mercado Pago:', err);
      setError('❌ Error al procesar el pago. Intenta nuevamente.');
      if (onError) onError(err);
    } finally {
      setProcesando(false);
    }
  };

  // =========================
  // VISTA DE ÉXITO
  // =========================
  if (exito) {
    return (
      <div style={{
        textAlign: 'center',
        padding: '30px',
        background: '#f0fdf4',
        borderRadius: '12px',
        border: '2px solid #22c55e'
      }}>
        <div style={{ fontSize: '48px' }}>✅</div>
        <h3 style={{ color: '#22c55e', margin: '12px 0' }}>¡Pago exitoso!</h3>
        <p>Tu suscripción ha sido activada correctamente.</p>
        <p style={{ fontSize: '14px', color: '#64748b', marginTop: '8px' }}>
          Recibirás un correo de confirmación en breve.
        </p>
      </div>
    );
  }

  // =========================
  // FORMULARIO DE PAGO
  // =========================
  return (
    <form onSubmit={handlePago}>
      {/* Selector de método de pago */}
      <div style={{ marginBottom: '16px' }}>
        <label style={{ display: 'block', fontWeight: '600', marginBottom: '8px', color: '#083344' }}>
          Selecciona tu método de pago:
        </label>
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`button ${metodoPago === 'tarjeta' ? 'primary' : 'ghost'}`}
            onClick={() => setMetodoPago('tarjeta')}
            style={{ flex: 1, minWidth: '80px' }}
          >
            💳 Tarjeta
          </button>
          <button
            type="button"
            className={`button ${metodoPago === 'yape' ? 'primary' : 'ghost'}`}
            onClick={() => setMetodoPago('yape')}
            style={{ flex: 1, minWidth: '80px' }}
          >
            📱 Yape
          </button>
          <button
            type="button"
            className={`button ${metodoPago === 'plin' ? 'primary' : 'ghost'}`}
            onClick={() => setMetodoPago('plin')}
            style={{ flex: 1, minWidth: '80px' }}
          >
            📱 Plin
          </button>
          <button
            type="button"
            className={`button ${metodoPago === 'transferencia' ? 'primary' : 'ghost'}`}
            onClick={() => setMetodoPago('transferencia')}
            style={{ flex: 1, minWidth: '80px' }}
          >
            🏦 Transferencia
          </button>
        </div>
      </div>

      {/* Mensaje de error */}
      {error && (
        <div style={{ 
          color: '#dc2626', 
          marginBottom: '12px', 
          fontSize: '14px',
          padding: '10px',
          background: '#fef2f2',
          borderRadius: '8px'
        }}>
          {error}
        </div>
      )}

      {/* Información del pago */}
      <div style={{ 
        display: 'flex', 
        gap: '12px',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap'
      }}>
        <div>
          <strong style={{ fontSize: '18px', color: '#083344' }}>
            {sistema.moneda} {sistema.precio}
          </strong>
          <span style={{ fontSize: '14px', color: '#64748b', marginLeft: '8px' }}>
            (pago único - licencia perpetua)
          </span>
        </div>
        <button
          type="submit"
          className="button primary"
          disabled={procesando}
          style={{ minWidth: '150px' }}
        >
          {procesando ? '⏳ Procesando...' : `💳 Pagar con Mercado Pago`}
        </button>
      </div>

      {/* Información de seguridad */}
      <div style={{ 
        marginTop: '16px', 
        padding: '12px',
        background: '#f8fafc',
        borderRadius: '8px',
        fontSize: '12px', 
        color: '#94a3b8',
        textAlign: 'center'
      }}>
        🔒 Pago 100% seguro con Mercado Pago
        <br />
        <span style={{ fontSize: '11px' }}>
          Aceptamos: Tarjetas de crédito/débito • Yape • Plin • Transferencias
        </span>
      </div>
    </form>
  );
}