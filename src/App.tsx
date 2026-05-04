import { useState } from 'react';
import { QrCode, RefreshCcw, Building, Activity, ShieldCheck, Mail, Phone, MapPin } from 'lucide-react';
import './App.css';

function App() {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div className="card-container">
      <div className={`flip-container ${isFlipped ? 'flipped' : ''}`} style={{ width: '350px', height: '550px' }}>
        <div className="flipper" style={{ width: '100%', height: '100%' }}>
          
          {/* FRONT OF CARD */}
          <div className="front">
            <div className="id-card">
              <div className="card-header">
                <h1 className="institution-name">Universidad Nacional del Altiplano</h1>
                <div className="card-type">Tarjeta de Identificación</div>
              </div>
              
              <div className="card-body">
                <div className="photo-container">
                  <img 
                    src="https://images.unsplash.com/photo-1568602471122-7832951cc4c5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=300&q=80" 
                    alt="Foto de Perfil" 
                    className="profile-photo"
                  />
                  <div className="status-badge">
                    <ShieldCheck size={16} />
                  </div>
                </div>
                
                <h2 className="user-name">Juan Pérez Quispe</h2>
                <div className="user-role">Docente Principal</div>
                
                <div className="info-grid">
                  <div className="info-item">
                    <span className="info-label">DNI</span>
                    <span className="info-value">76543210</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Código</span>
                    <span className="info-value">104593</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Facultad</span>
                    <span className="info-value">Ingeniería de Sistemas</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Vigencia</span>
                    <span className="info-value">DIC 2026</span>
                  </div>
                </div>
              </div>
              
              <div className="card-footer">
                <div className="qr-code">
                  <QrCode size={40} color="#1e293b" strokeWidth={1.5} />
                </div>
                <div className="footer-text">
                  Documento Intransferible<br/>
                  Uso Exclusivo Institucional<br/>
                  <strong>Puno - Perú</strong>
                </div>
              </div>
            </div>
          </div>
          
          {/* BACK OF CARD */}
          <div className="back">
            <div className="id-card">
              <div className="back-header">
                <h3 className="back-title">Datos Complementarios</h3>
              </div>
              
              <div className="back-body">
                <div className="complementary-data">
                  <div className="data-group">
                    <div className="data-group-title">
                      <Activity size={14} />
                      Información Médica
                    </div>
                    <div className="data-item">
                      <span className="label">Tipo de Sangre</span>
                      <span className="value">O+</span>
                    </div>
                    <div className="data-item">
                      <span className="label">Alergias</span>
                      <span className="value">Penicilina</span>
                    </div>
                    <div className="data-item">
                      <span className="label">Contacto Emergencia</span>
                      <span className="value">987 654 321</span>
                    </div>
                  </div>
                  
                  <div className="data-group">
                    <div className="data-group-title">
                      <Building size={14} />
                      Información Laboral
                    </div>
                    <div className="data-item">
                      <span className="label">Régimen</span>
                      <span className="value">Nombrado</span>
                    </div>
                    <div className="data-item">
                      <span className="label">Categoría</span>
                      <span className="value">Principal DE</span>
                    </div>
                    <div className="data-item">
                      <span className="label">Fecha Ingreso</span>
                      <span className="value">15/04/2010</span>
                    </div>
                  </div>

                  <div className="data-group">
                    <div className="data-group-title">
                      <MapPin size={14} />
                      Contacto
                    </div>
                    <div className="data-item">
                      <span className="label"><Mail size={12} style={{display: 'inline', marginRight: '4px'}}/>Email</span>
                      <span className="value">jperez@unap.edu.pe</span>
                    </div>
                    <div className="data-item">
                      <span className="label"><Phone size={12} style={{display: 'inline', marginRight: '4px'}}/>Teléfono</span>
                      <span className="value">951 123 456</span>
                    </div>
                  </div>
                </div>
                
                <div className="barcode-container">
                  <div className="barcode"></div>
                </div>
                <div style={{textAlign: 'center', fontSize: '0.7rem', color: '#94a3b8', marginTop: '0.5rem'}}>
                  || | |||| || ||| | ||| || |||
                </div>
              </div>
              
              <div className="card-footer" style={{ borderTop: 'none', background: 'transparent', padding: '0.5rem 1.5rem 1.5rem' }}>
                <div className="footer-text" style={{ textAlign: 'center', width: '100%' }}>
                  En caso de pérdida, devolver a la<br/>
                  Oficina de Recursos Humanos - UNA Puno
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </div>
      
      <div className="action-buttons">
        <button className="btn btn-primary" onClick={() => setIsFlipped(!isFlipped)}>
          <RefreshCcw size={18} />
          {isFlipped ? 'Ver Anverso' : 'Ver Reverso'}
        </button>
      </div>
    </div>
  );
}

export default App;
