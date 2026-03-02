import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import HeroSlider from '../components/HeroSlider';
import BlogCard from '../components/BlogCard';
import ContactSection from '../components/ContactSection';
import Footer from '../components/Footer';
import useScrollReveal from '../hooks/useScrollReveal';
import API from '../utils/api';

const HomePage = () => {
  const [blogs, setBlogs] = useState([]);
  const navigate = useNavigate();
  useScrollReveal();

  useEffect(() => {
    API.get('/blogs/page/home?limit=3').then(r => setBlogs(r.data)).catch(() => {});
  }, []);

  return (
    <div>
      <HeroSlider page="home" pageName="Welcome" />

      {/* About */}
      <section className="section">
        <div className="about-grid">
          <div className="reveal">
            <div className="section-label"><span>Our Mission</span></div>
            <h2 className="section-title">Investing in What Truly Matters</h2>
            <div className="divider" />
            <p className="section-desc">
              The Village Investors is a community-driven platform dedicated to holistic investment — 
              in personal growth, environmental stewardship, financial wisdom, and generous living. 
              We believe that true wealth is measured not just in portfolios, but in the legacy we leave.
            </p>
            <p className="section-desc" style={{ marginTop: 16 }}>
              Join thousands of village investors who are reshaping what it means to invest in life.
            </p>
            <div className="about-stats">
              {[
                { number: '5K+', label: 'Community Members' },
                { number: '4', label: 'Investment Pillars' },
                { number: '200+', label: 'Blog Articles' },
                { number: '100%', label: 'Purpose-Driven' },
              ].map(s => (
                <div key={s.label} className="stat-card">
                  <span className="stat-number">{s.number}</span>
                  <span className="stat-label">{s.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="about-image-wrap reveal reveal-delay-2">
            <div style={{ 
              width: '100%', aspectRatio: '4/5',
              background: 'linear-gradient(135deg, #2C4A3E 0%, #C9A84C 50%, #3D6B5B 100%)',
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              color: 'white', gap: 16
            }}>
              <div style={{ fontSize: '4rem', opacity: 0.8 }}>✦</div>
              <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.5rem', textAlign: 'center', padding: '0 32px' }}>
                "The village that invests in itself is the village that thrives."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Investment Pillars */}
      <section className="section" style={{ background: 'var(--cream-dark)', paddingTop: 80, paddingBottom: 80 }}>
        <div style={{ textAlign: 'center', marginBottom: 48 }} className="reveal">
          <div className="section-label" style={{ justifyContent: 'center' }}><span>Our Pillars</span></div>
          <h2 className="section-title" style={{ margin: '0 auto' }}>Four Ways to Invest</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24 }}>
          {[
            { icon: '🌱', title: 'Yourself', desc: 'Personal growth, health, mindset, and lifelong learning.', path: '/yourself' },
            { icon: '🌍', title: 'Earth', desc: 'Sustainable living, conservation, and environmental impact.', path: '/earth' },
            { icon: '📈', title: 'Stocks', desc: 'Smart financial strategies and market wisdom.', path: '/stocks' },
            { icon: '❤️', title: 'Generosity', desc: 'Philanthropy, community giving, and abundant mindset.', path: '/generosity' },
          ].map((p, i) => (
            <div 
              key={p.title} 
              className="reveal blog-card"
              style={{ transitionDelay: `${i * 100}ms`, cursor: 'pointer', padding: 32 }}
              onClick={() => navigate(p.path)}
            >
              <div style={{ fontSize: '2.5rem', marginBottom: 16 }}>{p.icon}</div>
              <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.5rem', marginBottom: 10 }}>{p.title}</h3>
              <p style={{ color: 'var(--warm-gray)', fontSize: '0.9rem', lineHeight: 1.7, marginBottom: 20 }}>{p.desc}</p>
              <span style={{ fontSize: '0.8rem', color: 'var(--gold-dark)', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                Explore →
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Top Blogs */}
      <section className="section">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 20 }}>
          <div className="reveal">
            <div className="section-label"><span>Featured Articles</span></div>
            <h2 className="section-title">Latest from the Village</h2>
          </div>
        </div>
        <div className="blogs-grid">
          {blogs.length > 0 
            ? blogs.map((blog, i) => <BlogCard key={blog._id} blog={blog} delay={i * 100} />)
            : [0,1,2].map(i => (
                <div key={i} className="blog-card reveal" style={{ transitionDelay: `${i * 100}ms` }}>
                  <div style={{ width: '100%', aspectRatio: '16/10', background: 'var(--cream-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--light-border)', fontSize: '2rem' }}>✦</div>
                  <div className="blog-card-body">
                    <span className="blog-card-tag">Village Insights</span>
                    <h3 className="blog-card-title">Article coming soon</h3>
                    <p className="blog-card-excerpt">Admin will add articles to this section. Check back soon for inspiring content.</p>
                  </div>
                </div>
              ))
          }
        </div>
      </section>

      <ContactSection />
      <Footer />
    </div>
  );
};

export default HomePage;
