// src/components/PagoStripe.jsx
import { useState } from 'react';
import { CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { addDoc, serverTimestamp } from 'firebase/firestore';
import { pagosRef, suscripcionesRef } from '../firebase';

export default function PagoStripe({ sistema, onSuccess, onError }) {
  const stripe = useStripe();
  const elements = useElements();
  const [procesando, setProcesando] = useState(false);
  const [error, setError] = useState('');
  const [exito, setExito] = useState(false);

  const handlePago = async (e) => {
    e.preventDefault();
    setProcesando(true);
    setError('');

    if (!stripe || !elements) {
      setError('❌ Error al cargar el sistema de pagos');
      setProcesando(false);
      return;
    }

    const cardElement = elements.getElement(CardElement);
    
    const { error: stripeError, paymentMethod } = await stripe.createPaymentMethod({
      type: 'card',
      card: cardElement,
    });

    if (stripeError) {
      setError(`❌ ${stripeError.message}`);
      setProcesando(false);
      return;
    }

    try {
      const pagoData = {
        sistemaId: sistema.id,
        sistemaNombre: sistema.nombre,
        monto: sistema.precio,
        moneda: sistema.moneda,
        metodo: 'stripe',
        stripePaymentId: paymentMethod.id,
        estado: 'completado',
        fecha: serverTimestamp(),
        email: 'cliente@email.com'
      };

      await addDoc(pagosRef(), pagoData);

      const hoy = new Date();
      const vencimiento = new Date();
      vencimiento.setDate(hoy.getDate() + 365);

      await addDoc(suscripcionesRef(), {
        sistemaId: sistema.id,
        sistemaNombre: sistema.nombre,
        estado: 'activa',
        fechaInicio: hoy.toISOString().split('T')[0],
        fechaVencimiento: vencimiento.toISOString().split('T')[0],
        monto: sistema.precio,
        metodo: 'stripe',
        stripePaymentId: paymentMethod.id,
        fechaCreacion: serverTimestamp()
      });

      setExito(true);
      setTimeout(() => {
        if (onSuccess) onSuccess();
      }, 2000);

    } catch (err) {
      console.error('Error:', err);
      setError('❌ Error al procesar el pago. Intenta nuevamente.');
      if (onError) onError(err);
    } finally {
      setProcesando(false);
    }
  };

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
      </div>
    );
  }

  return (
    <form onSubmit={handlePago}>
      <div style={{ 
        border: '1px solid #e2e8f0', 
        borderRadius: '10px', 
        padding: '16px',
        background: '#ffffff',
        marginBottom: '16px'
      }}>
        <CardElement 
          options={{
            style: {
              base: {
                fontSize: '16px',
                color: '#083344',
                '::placeholder': { color: '#94a3b8' },
                iconColor: '#06b6d4'
              }
            }
          }}
        />
      </div>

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

      <div style={{ 
        display: 'flex', 
        gap: '12px',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <div>
          <strong style={{ fontSize: '18px' }}>
            {sistema.moneda} {sistema.precio}
          </strong>
          <span style={{ fontSize: '14px', color: '#64748b', marginLeft: '8px' }}>
            (pago único)
          </span>
        </div>
        <button
          type="submit"
          className="button primary"
          disabled={!stripe || procesando}
          style={{ minWidth: '150px' }}
        >
          {procesando ? '⏳ Procesando...' : `💳 Pagar ahora`}
        </button>
      </div>
    </form>
  );
}