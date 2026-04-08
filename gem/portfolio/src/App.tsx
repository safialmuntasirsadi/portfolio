import React from 'react';
import { motion } from 'framer-motion';
import { 
  FileText, 
  Award, 
  BookOpen, 
  Mail, 
  Linkedin, 
  Github, 
  ExternalLink,
  Zap,
  Leaf,
  Database
} from 'lucide-react';
import './styles/App.css';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const stagger = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

function App() {
  return (
    <div className="App">
      <div className="blob" style={{ top: '-10%', right: '-10%' }}></div>
      <div className="blob" style={{ bottom: '10%', left: '-10%', background: 'rgba(52, 152, 219, 0.2)' }}></div>

      {/* --- HERO SECTION --- */}
      <section className="hero">
        <motion.div 
          className="hero-text"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="hero-tag">Agricultural Researcher</span>
          <h1>Safial <br /><span>Muntasir Sadi</span></h1>
          <p className="subtitle" style={{ fontSize: '1.4rem', color: 'var(--text-dim)', maxWidth: '600px', marginBottom: '40px' }}>
            Bridging the gap between <b>Genetic Variation</b> and <b>Climate-Smart Breeding</b> through precision data analysis.
          </p>
          
          <div style={{ display: 'flex', gap: '20px' }}>
            <a href="mailto:safialsadi181200@gmail.com" className="glass-card" style={{ padding: '12px 24px', borderRadius: '100px', display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--accent)', fontWeight: 600 }}>
              <Mail size={18} /> Get in Touch
            </a>
            <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
              <a href="https://www.linkedin.com/in/safial-muntasir-sadi" target="_blank" className="tag"><Linkedin size={20} /></a>
              <a href="https://researchgate.net/profile/Safial-Muntasir-Sadi" target="_blank" className="tag">RG</a>
            </div>
          </div>
        </motion.div>

        <motion.div 
          className="profile-hex floating"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >
          <img src="/1000088296.jpg" alt="Safial Muntasir Sadi" />
        </motion.div>
      </section>

      {/* --- BENTO SECTION --- */}
      <h2 className="section-title">Core Focus <Leaf size={40} color="var(--accent)" /></h2>
      
      <motion.div 
        className="bento-grid"
        variants={stagger}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
      >
        <motion.div className="glass-card bento-lg" variants={fadeIn}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '20px' }}>
            <Zap color="var(--accent)" />
            <h3>Research Philosophy</h3>
          </div>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-dim)' }}>
            My work focuses on the molecular and physiological basis of <b>crop stress resilience</b>. 
            By leveraging advanced data analysis, I characterize genetic variations to inform 
            the next generation of climate-smart precision breeding.
          </p>
          <div className="tags">
            <span className="tag">Molecular Biology</span>
            <span className="tag">Crop Physiology</span>
            <span className="tag">Precision Breeding</span>
          </div>
        </motion.div>

        <motion.div className="glass-card bento-md" variants={fadeIn}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '20px' }}>
            <Database color="var(--accent)" />
            <h3>Data Stack</h3>
          </div>
          <ul style={{ listStyle: 'none', color: 'var(--text-dim)' }}>
            <li style={{ marginBottom: '10px' }}>• R Programming for Ag-Science</li>
            <li style={{ marginBottom: '10px' }}>• GIS Mapping & Spatial Analysis</li>
            <li style={{ marginBottom: '10px' }}>• SPSS Statistical Modeling</li>
          </ul>
        </motion.div>

        {/* --- PUBLICATIONS BENTO --- */}
        <motion.div className="glass-card bento-full" variants={fadeIn}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <BookOpen color="var(--accent)" />
              <h3>Featured Publications</h3>
            </div>
          </div>
          
          <div className="pub-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px' }}>
            <div className="pub-item">
              <span className="pub-journal">IJISRT · 2024</span>
              <h4>Effectiveness of Combined Control Measures for Rugose Spiraling Whitefly</h4>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-dim)', marginTop: '10px' }}>A comprehensive scoping review of IPM strategies in Bangladesh.</p>
            </div>
            <div className="pub-item">
              <span className="pub-journal">ICECA · 2025</span>
              <h4>Biochar Based Closed Loop Systems</h4>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-dim)', marginTop: '10px' }}>Integrating pyrolysis and carbon sequestration for zero-waste farming.</p>
            </div>
            <div className="pub-item">
              <span className="pub-journal">MDPI · 2025</span>
              <h4>Salinity, Scarcity, and Survival</h4>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-dim)', marginTop: '10px' }}>Analyzing climate-induced water salinity impacts on irrigation.</p>
            </div>
          </div>
        </motion.div>

        {/* --- AWARDS & EXPERIENCE --- */}
        <motion.div className="glass-card bento-md" variants={fadeIn}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '20px' }}>
            <Award color="var(--accent)" />
            <h3>Top Honours</h3>
          </div>
          <div style={{ marginBottom: '20px' }}>
            <h4 style={{ color: 'var(--accent)' }}>Fellowship 2024</h4>
            <p style={{ fontSize: '0.85rem' }}>SZHMT Research Fellowship winner (120,000 BDT) for Boro Rice pest research.</p>
          </div>
          <div>
            <h4 style={{ color: 'var(--accent)' }}>Debate Champion</h4>
            <p style={{ fontSize: '0.85rem' }}>HSTU Interhall Debate Champion 2022.</p>
          </div>
        </motion.div>

        <motion.div className="glass-card bento-lg" variants={fadeIn}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '20px' }}>
            <FileText color="var(--accent)" />
            <h3>Recent Experience</h3>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
            <div>
              <h4>Soil Resource Development Institute</h4>
              <p style={{ color: 'var(--text-dim)' }}>Soil Science Intern · 2025</p>
            </div>
            <ExternalLink size={16} />
          </div>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-dim)' }}>
            Mastered field sampling and spectrophotometric analysis for soil health assessment.
          </p>
        </motion.div>
      </motion.div>

      <footer style={{ padding: '100px 0 40px', textAlign: 'center', color: 'var(--text-dim)', fontSize: '0.9rem' }}>
        <p>© 2026 Safial Muntasir Sadi · Built for Impact in Agriculture</p>
      </footer>
    </div>
  );
}

export default App;
