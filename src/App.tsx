import { useState } from 'react';
import { RefreshCcw, Wifi } from 'lucide-react';
import './App.css';
import cardData from './data.json';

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
                  <img src={cardData.institution.logoUrl} alt="Logo Institución" className="unap-logo" />
                  <div className="header-text">
                    <span>{cardData.institution.name1}</span>
                    <span>{cardData.institution.name2}</span>
                    <span>{cardData.institution.name3}</span>
                  </div>
                </div>
                <div className="header-line"></div>

                {/* Middle Section: Photo */}
                <div className="middle-section centered">
                  <div className="photo-wrapper">
                    <img src={cardData.user.photoUrl} alt="Foto de Perfil" className="portrait" />
                  </div>
                </div>

                {/* Name Section */}
                <div className="name-section">
                  <h2 className="person-name">{cardData.user.fullName}</h2>
                  <div className="name-line"></div>
                  <h3 className="person-role">{cardData.user.role}</h3>
                </div>
              </div>

              {/* Footer Section */}
              <div className="card-footer-nfc">
                <div className="nfc-badge">
                  <Wifi size={24} color="#333" strokeWidth={3} style={{ transform: 'rotate(90deg)' }} />
                  <span className="nfc-box">NFC</span>
                </div>
                <div className="id-number">{cardData.user.idNumber}</div>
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
                  <div className="data-group-title">Contacto</div>
                  <div className="data-item">
                    <span className="label">Email</span>
                    <span className="value">{cardData.contact.email}</span>
                  </div>
                  <div className="data-item">
                    <span className="label">Teléfono</span>
                    <span className="value">{cardData.contact.phone}</span>
                  </div>
                </div>

                <div className="data-group">
                  <div className="data-group-title">Información Laboral</div>
                  <div className="data-item">
                    <span className="label">Régimen</span>
                    <span className="value">{cardData.employment.regime}</span>
                  </div>
                  <div className="data-item">
                    <span className="label">Dependencia</span>
                    <span className="value">{cardData.employment.department}</span>
                  </div>
                  <div className="data-item">
                    <span className="label">Cargo</span>
                    <span className="value">{cardData.employment.position}</span>
                  </div>
                  <div className="data-item">
                    <span className="label">F. Ingreso</span>
                    <span className="value">{cardData.employment.entryDate}</span>
                  </div>
                </div>

                {/* Signature Section */}
                <div className="signature-container">
                  <img src={cardData.institution.signatureUrl} alt="Firma Autorizada" className="signature-img" />
                  <div className="signature-line"></div>
                  <div className="signature-role">Firma Autorizada</div>
                </div>
              </div>

              <div className="card-footer-nfc">
                <div className="nfc-badge">
                  <span style={{ fontSize: '0.7rem', color: '#666', fontWeight: 600 }}>Propiedad de la Universidad Nacional del Altiplano</span>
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
