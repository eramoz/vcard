import { useState } from 'react';
import { RefreshCcw, Wifi } from 'lucide-react';
import './App.css';

// Usamos el logo de Wikipedia como placeholder realista para la UNAP
//const LOGO_URL = "https://upload.wikimedia.org/wikipedia/commons/4/41/Logo_UNAP.png";
const LOGO_URL = "/assets/Logo_UNAP.png";
const PORTRAIT_URL = "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80";

function App() {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div className="card-container">
      <div className={`flip-container ${isFlipped ? 'flipped' : ''}`} style={{ width: '350px', height: '550px' }}>
        <div className="flipper">

          {/* FRONT OF CARD */}
          <div className="front">
            <div className="id-card">
              {/* Blue stripe on the right */}
              <div className="blue-stripe"></div>

              <div className="card-content">
                {/* Header Section */}
                <div className="header-section">
                  <img src={LOGO_URL} alt="Logo UNAP" className="unap-logo" />
                  <div className="header-text">
                    <span>UNIVERSIDAD</span>
                    <span>NACIONAL DEL</span>
                    <span>ALTIPLANO</span>
                  </div>
                </div>
                <div className="header-line"></div>

                {/* Middle Section: Photo */}
                <div className="middle-section centered">
                  <div className="photo-wrapper">
                    <img src={PORTRAIT_URL} alt="Foto de Perfil" className="portrait" />
                  </div>
                </div>

                {/* Name Section */}
                <div className="name-section">
                  <h2 className="person-name">Edison Jossep Ramos Muñoz</h2>
                  <div className="name-line"></div>
                  <h3 className="person-role">JEFE - OTI</h3>
                </div>
              </div>

              {/* Footer Section */}
              <div className="card-footer-nfc">
                <div className="nfc-badge">
                  <Wifi size={24} color="#333" strokeWidth={3} />
                  <span className="nfc-box">NFC</span>
                </div>
                <div className="id-number">0123456</div>
              </div>
            </div>
          </div>

          {/* BACK OF CARD */}
          <div className="back">
            <div className="id-card">
              <div className="blue-stripe"></div>

              <div className="back-header">
                <h3 className="back-title">Datos Complementarios</h3>
              </div>

              <div className="back-body">
                <div className="data-group">
                  <div className="data-group-title">Información Médica</div>
                  <div className="data-item">
                    <span className="label">Tipo de Sangre</span>
                    <span className="value">O+</span>
                  </div>
                  <div className="data-item">
                    <span className="label">Alergias</span>
                    <span className="value">Ninguna</span>
                  </div>
                  <div className="data-item">
                    <span className="label">Emergencia</span>
                    <span className="value">987 654 321</span>
                  </div>
                </div>

                <div className="data-group">
                  <div className="data-group-title">Información Laboral</div>
                  <div className="data-item">
                    <span className="label">Régimen</span>
                    <span className="value">D.L. 276</span>
                  </div>
                  <div className="data-item">
                    <span className="label">Dependencia</span>
                    <span className="value">Oficina de TI</span>
                  </div>
                  <div className="data-item">
                    <span className="label">F. Ingreso</span>
                    <span className="value">01/03/2018</span>
                  </div>
                </div>

                <div className="data-group">
                  <div className="data-group-title">Contacto</div>
                  <div className="data-item">
                    <span className="label">Email</span>
                    <span className="value">eramos@unap.edu.pe</span>
                  </div>
                  <div className="data-item">
                    <span className="label">Teléfono</span>
                    <span className="value">951 123 456</span>
                  </div>
                </div>
              </div>

              <div className="card-footer-nfc">
                <div className="nfc-badge">
                  <span style={{ fontSize: '0.7rem', color: '#666', fontWeight: 600 }}>Propiedad de la UNA Puno</span>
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
