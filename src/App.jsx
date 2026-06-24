// src/App.jsx - VERSIÓN COMPLETA SIN CONTACTAR Y DEMO EN TARJETAS
import { useEffect, useState } from 'react';
import { SISTEMAS, CATEGORIAS, ESTADISTICAS } from './data/sistemas';
import './styles.css';

function App() {
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState('todos');
  const [modalAbierto, setModalAbierto] = useState(false);
  const [sistemaSeleccionado, setSistemaSeleccionado] = useState(null);
  const [chatAbierto, setChatAbierto] = useState(false);
  const [mensajeChat, setMensajeChat] = useState('');
  const [chatMessages, setChatMessages] = useState([
    { tipo: 'bot', texto: '👋 ¡Hola! Soy el asistente virtual de DigiFix Creations. ¿En qué puedo ayudarte?' }
  ]);
  const [formContacto, setFormContacto] = useState({
    nombre: '',
    email: '',
    telefono: '',
    mensaje: ''
  });

  const sistemasFiltrados = categoriaSeleccionada === 'todos'
    ? SISTEMAS
    : SISTEMAS.filter(s => s.categoria === categoriaSeleccionada);

  // =========================
  // PARTICLES CON FONDO NEGRO
  // =========================
  useEffect(() => {
    const canvas = document.createElement('canvas');
    canvas.id = 'particle-canvas';
    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.zIndex = '0';
    canvas.style.pointerEvents = 'none';
    canvas.style.background = '#0a0a0f';
    document.body.prepend(canvas);

    const ctx = canvas.getContext('2d');
    
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const particles = [];
    const numParticles = 120;
    const colors = ['#06b6d4', '#0e7490', '#22d3ee', '#0891b2', '#60a5fa', '#818cf8'];

    for (let i = 0; i < numParticles; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 3 + 1.5,
        dx: (Math.random() - 0.5) * 1.5,
        dy: (Math.random() - 0.5) * 1.5,
        color: colors[Math.floor(Math.random() * colors.length)],
        opacity: Math.random() * 0.6 + 0.3,
      });
    }

    const connectParticles = () => {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          
          if (distance < 150) {
            const opacity = 0.3 * (1 - distance / 150);
            ctx.beginPath();
            ctx.strokeStyle = `rgba(6, 182, 212, ${opacity})`;
            ctx.lineWidth = 0.8;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach(p => {
        p.x += p.dx;
        p.y += p.dy;
        
        if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
        
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.opacity;
        ctx.fill();
        ctx.globalAlpha = 1;
      });
      
      connectParticles();
      requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (canvas.parentNode) {
        canvas.parentNode.removeChild(canvas);
      }
    };
  }, []);

  // =========================
  // FUNCIONES
  // =========================
  const handleContactar = (sistema) => {
    setSistemaSeleccionado(sistema);
    setModalAbierto(true);
  };

  const cerrarModal = () => {
    setModalAbierto(false);
    setSistemaSeleccionado(null);
    setFormContacto({
      nombre: '',
      email: '',
      telefono: '',
      mensaje: ''
    });
  };

  const handleSubmitContacto = (e) => {
    e.preventDefault();
    alert('📩 ¡Gracias por contactarnos! Te responderemos en breve.');
    cerrarModal();
  };

  const handleWhatsApp = (sistema) => {
    const mensaje = encodeURIComponent(
      `Hola, quiero más información sobre el sistema: ${sistema?.nombre || 'DigiFix Creations'}`
    );
    window.open(`https://wa.me/51981041162?text=${mensaje}`, '_blank');
  };

  const handleYape = () => {
    alert('📱 Yape: +51 981 041 162');
  };

  const handleLinkedIn = () => {
    window.open('https://www.linkedin.com/in/miguelangelampueroh/', '_blank');
  };

  const handleEnviarChat = () => {
    if (!mensajeChat.trim()) return;

    const userMessage = mensajeChat.trim();
    setChatMessages(prev => [...prev, { tipo: 'usuario', texto: userMessage }]);
    setMensajeChat('');

    setTimeout(() => {
      let respuesta = '';
      const msg = userMessage.toLowerCase();

      if (msg.includes('precio') || msg.includes('costo') || msg.includes('cuanto')) {
        respuesta = '💰 Nuestros sistemas tienen precios desde S/ 1,200 hasta S/ 1,800 (pago único). Aceptamos Yape y Plin. ¿Te gustaría más información?';
      } else if (msg.includes('contrato') || msg.includes('cotizacion')) {
        respuesta = '📋 El Sistema de Contratos y Cotizaciones incluye: gestión de clientes, PDF automáticos, control de pagos y más. ¿Te interesa?';
      } else if (msg.includes('inventario') || msg.includes('stock')) {
        respuesta = '📦 El Sistema de Inventario incluye: gestión de productos, control de stock, compras, ventas y reportes. ¿Te gustaría más información?';
      } else if (msg.includes('historia') || msg.includes('clinica') || msg.includes('paciente')) {
        respuesta = '🏥 El Sistema de Historia Clínica incluye: gestión de pacientes, citas, recetas electrónicas y reportes. ¿Te gustaría más información?';
      } else if (msg.includes('yape') || msg.includes('plin')) {
        respuesta = '📱 Aceptamos pagos con Yape y Plin. Contáctanos por WhatsApp para más detalles del pago.';
      } else if (msg.includes('hola') || msg.includes('buenas') || msg.includes('saludos')) {
        respuesta = '👋 ¡Hola! Bienvenido a DigiFix Creations. ¿Cómo puedo ayudarte hoy? Puedes preguntarme sobre precios, sistemas o métodos de pago.';
      } else {
        respuesta = '🤔 Gracias por tu mensaje. ¿Te gustaría saber más sobre alguno de nuestros sistemas? Tenemos: 📋 Contratos, 📦 Inventario y 🏥 Historia Clínica. También puedes contactarme directamente por WhatsApp para más información.';
      }

      setChatMessages(prev => [...prev, { tipo: 'bot', texto: respuesta }]);
    }, 600);
  };

  return (
    <div className="app">
      {/* ========================= */}
      {/* HEADER */}
      {/* ========================= */}
      <header className="header-modern">
        <div className="container">
          <div className="header-content">
            <div className="logo">
              <img 
                src="/logo.png" 
                alt="DigiFix Creations" 
                className="logo-img"
                onError={(e) => {
                  e.target.style.display = 'none';
                  const parent = e.target.parentElement;
                  const fallback = document.createElement('div');
                  fallback.className = 'logo-icon-wrapper';
                  fallback.innerHTML = '🚀';
                  parent.insertBefore(fallback, e.target);
                }}
              />
            </div>
            <nav className="nav">
              <a href="#sistemas" className="nav-link">Sistemas</a>
              <a href="#features" className="nav-link">Características</a>
            </nav>
          </div>
        </div>
      </header>

      {/* ========================= */}
      {/* HERO */}
      {/* ========================= */}
      <section className="hero-modern">
        <div className="container">
          <div className="hero-grid">
            <div className="hero-text">
              <div className="hero-badge">🚀 DigiFix Creations</div>
              <h1 className="hero-title">
                Soluciones digitales para tu<br />
                <span className="hero-highlight">negocio</span>
              </h1>
              <p className="hero-description">
                Sistemas completos, modernos y escalables diseñados para hacer crecer tu empresa.
                Elige el sistema que mejor se adapte a tus necesidades.
              </p>
              <div className="hero-buttons">
                <a href="#sistemas" className="button primary hero-btn">Ver sistemas</a>
                <button className="button ghost hero-btn" onClick={() => handleContactar(null)}>
                  Solicitar información
                </button>
              </div>
              <div className="hero-stats">
                <div className="hero-stat">
                  <span className="hero-stat-number">+50</span>
                  <span className="hero-stat-label">Empresas confían</span>
                </div>
                <div className="hero-stat">
                  <span className="hero-stat-number">100%</span>
                  <span className="hero-stat-label">Satisfacción</span>
                </div>
                <div className="hero-stat">
                  <span className="hero-stat-number">24/7</span>
                  <span className="hero-stat-label">Soporte</span>
                </div>
              </div>
            </div>
            <div className="hero-image">
              <div className="hero-illustration">
                <div className="floating-icon icon-1">📋</div>
                <div className="floating-icon icon-2">📦</div>
                <div className="floating-icon icon-3">🏥</div>
                <div className="floating-icon icon-4">📊</div>
                <div className="floating-icon icon-5">💳</div>
                <div className="hero-illustration-bg"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================= */}
      {/* ESTADÍSTICAS */}
      {/* ========================= */}
      <section className="estadisticas-modern">
        <div className="container">
          <div className="stats-grid-modern">
            <div className="stat-card-modern">
              <div className="stat-icon-wrapper">
                <span className="stat-icon">📦</span>
              </div>
              <strong>{ESTADISTICAS.total}</strong>
              <span>Sistemas disponibles</span>
            </div>
            <div className="stat-card-modern">
              <div className="stat-icon-wrapper">
                <span className="stat-icon">✅</span>
              </div>
              <strong>{ESTADISTICAS.disponibles}</strong>
              <span>Disponibles</span>
            </div>
            <div className="stat-card-modern">
              <div className="stat-icon-wrapper">
                <span className="stat-icon">⚙️</span>
              </div>
              <strong>{ESTADISTICAS.enDesarrollo}</strong>
              <span>En desarrollo</span>
            </div>
            <div className="stat-card-modern">
              <div className="stat-icon-wrapper">
                <span className="stat-icon">🚀</span>
              </div>
              <strong>{ESTADISTICAS.proximamente}</strong>
              <span>Próximamente</span>
            </div>
          </div>
        </div>
      </section>

      {/* ========================= */}
      {/* SISTEMAS - SOLO WHATSAPP Y YAPE */}
      {/* ========================= */}
      <section id="sistemas" className="sistemas-modern">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-badge">Nuestros Sistemas</span>
              <h2 className="section-title-modern">Soluciones diseñadas para cada tipo de negocio</h2>
            </div>
            <div className="filtros-modern">
              <button
                className={`filtro-btn-modern ${categoriaSeleccionada === 'todos' ? 'active' : ''}`}
                onClick={() => setCategoriaSeleccionada('todos')}
              >
                🎯 Todos
              </button>
              {CATEGORIAS.map(categoria => (
                <button
                  key={categoria}
                  className={`filtro-btn-modern ${categoriaSeleccionada === categoria ? 'active' : ''}`}
                  onClick={() => setCategoriaSeleccionada(categoria)}
                >
                  {categoria}
                </button>
              ))}
            </div>
          </div>

          <div className="sistemas-grid-modern">
            {sistemasFiltrados.map((sistema) => (
              <div key={sistema.id} className="sistema-card-modern">
                {sistema.popular && (
                  <div className="popular-badge-modern">⭐ Más popular</div>
                )}
                <div className="sistema-card-header">
                  <div className="sistema-icon-modern">{sistema.icono}</div>
                  <div className="sistema-estado-modern">
                    {sistema.estado === 'disponible' && '✅ Disponible'}
                    {sistema.estado === 'en-desarrollo' && '⚙️ En desarrollo'}
                    {sistema.estado === 'proximamente' && '🚀 Próximamente'}
                  </div>
                </div>
                <h3 className="sistema-title-modern">{sistema.nombre}</h3>
                <p className="sistema-descripcion-modern">{sistema.descripcion}</p>
                <div className="sistema-caracteristicas-modern">
                  {sistema.caracteristicas.slice(0, 4).map((c, i) => (
                    <div key={i} className="caracteristica-modern">✓ {c}</div>
                  ))}
                  {sistema.caracteristicas.length > 4 && (
                    <div className="caracteristica-mas-modern">
                      + {sistema.caracteristicas.length - 4} características más
                    </div>
                  )}
                </div>
                <div className="sistema-botones-modern">
                  <button 
                    className="button whatsapp-btn" 
                    onClick={() => handleWhatsApp(sistema)}
                  >
                    <img src="/icons/whatsapp.png" alt="WhatsApp" className="btn-icon" />
                    WhatsApp
                  </button>
                  <button 
                    className="button yape-btn" 
                    onClick={handleYape}
                  >
                    <img src="/icons/yape.png" alt="Yape" className="btn-icon" />
                    Yape
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================= */}
      {/* FEATURES */}
      {/* ========================= */}
      <section id="features" className="features-modern">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-badge">¿Por qué elegirnos?</span>
              <h2 className="section-title-modern">Características que marcan la diferencia</h2>
            </div>
          </div>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🔒</div>
              <h3>Seguridad total</h3>
              <p>Tus datos están protegidos con los más altos estándares de seguridad.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📱</div>
              <h3>Responsive</h3>
              <p>Funciona perfectamente en cualquier dispositivo: móvil, tablet o escritorio.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>Rápido y eficiente</h3>
              <p>Optimizado para ofrecer la mejor experiencia de usuario.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💬</div>
              <h3>Soporte 24/7</h3>
              <p>Te acompañamos en cada paso con soporte técnico personalizado.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ========================= */}
      {/* CTA FINAL */}
      {/* ========================= */}
      <section className="cta-final-modern">
        <div className="container">
          <div className="cta-content">
            <h2>¿Listo para transformar tu negocio?</h2>
            <p>Contáctanos y te ayudaremos a elegir el sistema perfecto para ti.</p>
            <button className="button primary cta-btn" onClick={() => handleContactar(null)}>
              📞 Contactar ahora
            </button>
          </div>
        </div>
      </section>

      {/* ========================= */}
      {/* MODAL DE CONTACTO */}
      {/* ========================= */}
      {modalAbierto && (
        <div className="modal-overlay" onClick={cerrarModal}>
          <div className="modal-content" style={{ maxWidth: '550px' }} onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>📩 Solicitar información</h2>
              <button className="modal-close" onClick={cerrarModal}>×</button>
            </div>
            <div className="modal-body">
              <form onSubmit={handleSubmitContacto}>
                {sistemaSeleccionado && (
                  <div className="campo-info">
                    <strong>Sistema seleccionado:</strong> {sistemaSeleccionado.nombre}
                    <br />
                    <span style={{ fontSize: '14px', color: '#64748b' }}>
                      💬 Pago con Yape o Plin - Contáctanos para más detalles
                    </span>
                  </div>
                )}
                <input
                  placeholder="👤 Nombre completo"
                  value={formContacto.nombre}
                  onChange={(e) => setFormContacto({ ...formContacto, nombre: e.target.value })}
                  required
                />
                <input
                  type="email"
                  placeholder="✉️ Correo electrónico"
                  value={formContacto.email}
                  onChange={(e) => setFormContacto({ ...formContacto, email: e.target.value })}
                  required
                />
                <input
                  placeholder="📱 Teléfono"
                  value={formContacto.telefono}
                  onChange={(e) => setFormContacto({ ...formContacto, telefono: e.target.value })}
                  required
                />
                <textarea
                  placeholder="📝 ¿Qué sistema te interesa y qué necesitas?"
                  value={formContacto.mensaje}
                  onChange={(e) => setFormContacto({ ...formContacto, mensaje: e.target.value })}
                  rows="4"
                />
                <button className="button primary" type="submit" style={{ width: '100%' }}>
                  📩 Enviar solicitud
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* ========================= */}
      {/* CHATBOT */}
      {/* ========================= */}
      <div className="chatbot-container">
        {chatAbierto && (
          <div className="chatbot-window">
            <div className="chatbot-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <img 
                  src="/robot.png" 
                  alt="Robot" 
                  style={{ width: '28px', height: '28px' }}
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.parentElement.innerHTML = '🤖';
                  }}
                />
                <span>Asistente DigiFix</span>
              </div>
              <button onClick={() => setChatAbierto(false)} className="chatbot-close">×</button>
            </div>
            <div className="chatbot-messages">
              {chatMessages.map((msg, index) => (
                <div key={index} className={`chatbot-message ${msg.tipo === 'bot' ? 'bot' : 'usuario'}`}>
                  {msg.texto}
                </div>
              ))}
            </div>
            <div className="chatbot-input">
              <input
                type="text"
                placeholder="Escribe tu mensaje..."
                value={mensajeChat}
                onChange={(e) => setMensajeChat(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleEnviarChat()}
              />
              <button onClick={handleEnviarChat}>📤</button>
            </div>
          </div>
        )}
        <button className="chatbot-toggle" onClick={() => setChatAbierto(!chatAbierto)}>
          <img 
            src="/robot.png" 
            alt="Chat" 
            style={{ width: '60px', height: '60px' }}
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.parentElement.innerHTML = '💬';
            }}
          />
        </button>
      </div>

      {/* ========================= */}
      {/* FOOTER */}
      {/* ========================= */}
      <footer className="footer-modern">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <div className="footer-logo">
                <img 
                  src="/logo.png" 
                  alt="DigiFix Creations" 
                  style={{ height: '40px', width: 'auto' }}
                  onError={(e) => {
                    e.target.style.display = 'none';
                    const parent = e.target.parentElement;
                    parent.innerHTML = `<span style="font-size:32px;">🚀</span><h3 style="color:white;font-size:20px;margin:0;">DigiFix Creations</h3>`;
                  }}
                />
                <h3>DigiFix Creations</h3>
              </div>
              <p>Soluciones digitales para tu negocio</p>
              <div className="footer-social">
                <a 
                  href="https://wa.me/51981041162?text=Quiero%20más%20información%20de%20los%20sistemas%20de%20DigiFix%20Creations" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="social-link"
                  title="WhatsApp"
                >
                  <img src="/icons/whatsapp.png" alt="WhatsApp" className="social-icon" />
                </a>
                <a 
                  href="https://www.linkedin.com/in/miguelangelampueroh/" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="social-link"
                  title="LinkedIn"
                >
                  <img src="/icons/linkedin.png" alt="LinkedIn" className="social-icon" />
                </a>
                <a 
                  href="mailto:miguel.ampueroh@gmail.com" 
                  className="social-link"
                  title="Email"
                >
                  <img src="/icons/correo.png" alt="Email" className="social-icon" />
                </a>
              </div>
            </div>
            <div className="footer-links">
              <h4>Productos</h4>
              <a href="#sistemas">Sistema de Contratos</a>
              <a href="#sistemas">Sistema de Inventario</a>
              <a href="#sistemas">Sistema de Historia Clínica</a>
            </div>
            <div className="footer-links">
              <h4>Empresa</h4>
              <a href="#sistemas">Nosotros</a>
              <a href="#contacto" onClick={() => handleContactar(null)}>Contacto</a>
              <a href="#sistemas">Soporte</a>
            </div>
            <div className="footer-links">
              <h4>Contacto</h4>
              <a 
                href="mailto:miguel.ampueroh@gmail.com" 
                style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
              >
                <img src="/icons/correo.png" alt="Email" style={{ width: '20px', height: '20px' }} />
                miguel.ampueroh@gmail.com
              </a>
              <a 
                href="#" 
                onClick={() => window.open('https://wa.me/51981041162', '_blank')} 
                style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
              >
                <img src="/icons/whatsapp.png" alt="WhatsApp" style={{ width: '20px', height: '20px' }} />
                +51 981 041 162
              </a>
              <a 
                href="#" 
                onClick={handleLinkedIn} 
                style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
              >
                <img src="/icons/linkedin.png" alt="LinkedIn" style={{ width: '20px', height: '20px' }} />
                LinkedIn
              </a>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© 2026 DigiFix Creations - Todos los derechos reservados</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;