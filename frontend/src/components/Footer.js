import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import API, { getImageUrl } from '../utils/api';

const Footer = () => {
  const [logo, setLogo] = useState(null);

  useEffect(() => {
    API.get('/settings/logo').then(r => {
      if (r.data?.value) setLogo(getImageUrl(r.data.value));
    }).catch(() => {});
  }, []);

  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <div className="footer-logo">
            {logo && <img src={logo} alt="Logo" />}
            <div className="footer-logo-text">The Village <span>Investors</span></div>
          </div>
          <p>
            Empowering individuals to invest in what truly matters — 
            themselves, the earth, their financial future, and generous giving.
          </p>
        </div>

        <div>
          <h4 className="footer-heading">Navigate</h4>
          <ul className="footer-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/yourself">Yourself</Link></li>
            <li><Link to="/earth">Earth</Link></li>
            <li><Link to="/stocks">Stocks</Link></li>
            <li><Link to="/generosity">Generosity</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="footer-heading">Resources</h4>
          <ul className="footer-links">
            <li><a href="#contact">Contact Us</a></li>
            <li><Link to="/admin/login">Admin Portal</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="footer-heading">Philosophy</h4>
          <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.88rem', lineHeight: 1.8 }}>
            "The village that invests in itself is the village that thrives."
          </p>
          <div style={{ marginTop: 20, display: 'flex', gap: 10 }}>
            {['✦', '◆', '❋'].map((s, i) => (
              <div key={i} style={{ 
                width: 36, height: 36, border: '1px solid rgba(201,168,76,0.3)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: 'rgba(201,168,76,0.6)', fontSize: '0.8rem', cursor: 'pointer',
                transition: 'all 0.3s'
              }}>{s}</div>
            ))}
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} The Village Investors. All rights reserved.</p>
        <p>Built with purpose & intention.</p>
      </div>
    </footer>
  );
};

export default Footer;
