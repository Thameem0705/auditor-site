import { useState, useRef } from 'react'
import Layout from './components/Layout'
import './App.css'
import statutoryImg from './assets/statutory.png'
import taxImg from './assets/tax.png'
import riskImg from './assets/risk.png'
import registrationImg from './assets/registration.png'
import heroImg from './assets/hero_new.png'
import processImg from './assets/process.png'
import meetingImg from './assets/meeting.png'
import aboutTeamImg from './assets/about_team.png'
import expertAnsariImg from './assets/expert_ansari.png'
import expertSharmaImg from './assets/expert_sharma.png'
import emailjs from '@emailjs/browser';

const ContactForm = () => {
  const form = useRef();
  const [status, setStatus] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('sending');

    // EmailJS Configuration
    const SERVICE_ID = 'service_sllqas9';
    const TEMPLATE_ID = 'template_ljfdqgy';
    const PUBLIC_KEY = 'Cg_XGINeokOd9yN7N';

    emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form.current, PUBLIC_KEY)
      .then((result) => {
        console.log(result.text);
        setStatus('success');
        e.target.reset();
      }, (error) => {
        console.log(error.text);
        setStatus('error');
      });
  };

  return (
    <form ref={form} onSubmit={handleSubmit}>
      {status === 'success' && (
        <div className="success-message">Thank you! Your message has been sent.</div>
      )}
      {status === 'error' && (
        <div className="error-message">Failed to send message. Please check your configuration.</div>
      )}
      <div style={{ marginBottom: '15px' }}>
        <label style={{ display: 'block', marginBottom: '5px' }}>Name</label>
        <input
          type="text"
          name="from_name"
          required
          style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #ddd' }}
        />
      </div>
      <div style={{ marginBottom: '15px' }}>
        <label style={{ display: 'block', marginBottom: '5px' }}>Email</label>
        <input
          type="email"
          name="from_email"
          required
          style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #ddd' }}
        />
      </div>
      <div style={{ marginBottom: '15px' }}>
        <label style={{ display: 'block', marginBottom: '5px' }}>Message</label>
        <textarea
          rows="4"
          name="message"
          required
          style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #ddd' }}
        ></textarea>
      </div>
      <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending...' : 'Send Message'}
      </button>
    </form>
  );
};

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <div className="container" style={{ padding: '0' }}>
            <section className="hero-section" style={{
              backgroundImage: `linear-gradient(rgba(0, 51, 102, 0.8), rgba(0, 51, 102, 0.8)), url(${heroImg})`
            }}>
              <h1 className="typewriter hero-title animate-zoom-in">Expert Auditing & Assurance Services</h1>
              <p className="hero-text animate-zoom-in delay-200">
                We provide comprehensive auditing solutions to ensure your business compliance and financial health.
              </p>
              <button className="btn btn-primary animate-zoom-in delay-400" onClick={() => setCurrentPage('contact')} style={{ marginTop: '20px', backgroundColor: '#DAA520', color: '#003366' }}>
                Get a Free Consultation
              </button>
            </section>





            <section className="container" style={{ marginTop: '60px' }}>
              <h2>Why Choose Us?</h2>
              <div className="grid-container">
                <div className="card">
                  <h3>Experienced Team</h3>
                  <p>Our certified auditors bring years of experience across various industries.</p>
                </div>
                <div className="card">
                  <h3>Detailed Reporting</h3>
                  <p>We provide clear, actionable insights, not just numbers.</p>
                </div>
                <div className="card">
                  <h3>Compliance Focused</h3>
                  <p>Stay ahead of regulatory changes with our proactive approach.</p>
                </div>
              </div>
            </section>

            <section className="container" style={{ marginTop: '60px', display: 'flex', flexDirection: 'column', gap: '40px' }}>
              <div className="grid-container" style={{ alignItems: 'center' }}>
                <div className="animate-slide-up">
                  <h2 style={{ marginBottom: '20px' }}>Our Auditing Process</h2>
                  <p style={{ marginBottom: '15px' }}>We follow a rigorous, transparent process to ensure every detail is accounted for.</p>
                  <ul style={{ listStyle: 'none', padding: 0 }}>
                    <li style={{ marginBottom: '10px', display: 'flex', alignItems: 'center' }}>
                      <span style={{ background: '#DAA520', color: 'white', width: '30px', height: '30px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', marginRight: '15px' }}>1</span>
                      Initial Consultation & Planning
                    </li>
                    <li style={{ marginBottom: '10px', display: 'flex', alignItems: 'center' }}>
                      <span style={{ background: '#DAA520', color: 'white', width: '30px', height: '30px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', marginRight: '15px' }}>2</span>
                      Data Collection & Analysis
                    </li>
                    <li style={{ marginBottom: '10px', display: 'flex', alignItems: 'center' }}>
                      <span style={{ background: '#DAA520', color: 'white', width: '30px', height: '30px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', marginRight: '15px' }}>3</span>
                      Reporting & Strategic Advice
                    </li>
                  </ul>
                </div>
                <div className="animate-slide-up delay-200">
                  <img src={processImg} alt="Auditing Process" className="animate-float" style={{ width: '100%', borderRadius: '8px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }} />
                </div>
              </div>

              <div className="grid-container" style={{ alignItems: 'center' }}>
                <div className="animate-slide-up delay-200" style={{ order: 2 }}> {/* Image on right for desktop, but grid might reorder. Let's keep simple grid */}
                  <img src={meetingImg} alt="Client Success" className="animate-float" style={{ width: '100%', borderRadius: '8px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }} />
                </div>
                <div className="animate-slide-up" style={{ order: 1 }}>
                  <h2 style={{ marginBottom: '20px' }}>Partnering for Your Success</h2>
                  <p>
                    We don't just audit; we partner with you to understand your business goals. Our insights help you minimize risk and identify new opportunities for growth.
                  </p>
                  <button className="btn btn-primary" onClick={() => setCurrentPage('contact')} style={{ marginTop: '20px' }}>
                    Talk to an Expert
                  </button>
                </div>
              </div>
            </section>

            <section className="container" style={{ marginTop: '60px', marginBottom: '60px' }}>
              <h2>What Our Clients Say</h2>
              <div className="grid-container">
                <div className="card" style={{ fontStyle: 'italic' }}>
                  <p>"Ansari & Co helped us streamline our tax filing process and saved us significant money. Highly recommended!"</p>
                  <p style={{ marginTop: '15px', fontWeight: 'bold', fontStyle: 'normal' }}>- John Doe, CEO of TechStart</p>
                </div>
                <div className="card" style={{ fontStyle: 'italic' }}>
                  <p>"Their audit team is thorough, professional, and provided valuable insights into our financial operations."</p>
                  <p style={{ marginTop: '15px', fontWeight: 'bold', fontStyle: 'normal' }}>- Sarah Smith, CFO of RetailGiant</p>
                </div>
                <div className="card" style={{ fontStyle: 'italic' }}>
                  <p>"Excellent service for company registration. They handled everything smoothly and efficiently."</p>
                  <p style={{ marginTop: '15px', fontWeight: 'bold', fontStyle: 'normal' }}>- Mike Johnson, Founder of GreenEnergy</p>
                </div>
              </div>
            </section>
          </div>
        );
      case 'services':
        return (
          <div className="container animate-fade-in" style={{ padding: '40px 0' }}>
            <h1>Our Services</h1>
            <div className="grid-container">

              <div className="animate-slide-up delay-100 service-card" style={{ background: 'white', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', overflow: 'hidden' }}>
                <img src={statutoryImg} alt="Statutory Audits" style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
                <div style={{ padding: '20px' }}>
                  <h3>Statutory Audits</h3>
                  <p style={{ marginBottom: '15px' }}>Ensuring your financial statements are accurate and compliant with all regulatory standards (IFRS/GAAP).</p>
                  <button className="btn btn-outline" onClick={() => setCurrentPage('service-statutory')}>Read More</button>
                </div>
              </div>

              <div className="animate-slide-up delay-200 service-card" style={{ background: 'white', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', overflow: 'hidden' }}>
                <img src={taxImg} alt="Tax Consultancy" style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
                <div style={{ padding: '20px' }}>
                  <h3>Tax Consultancy & Filing</h3>
                  <p style={{ marginBottom: '15px' }}>Strategic tax planning, return filing, and representation before tax authorities to minimize liabilities.</p>
                  <button className="btn btn-outline" onClick={() => setCurrentPage('service-tax')}>Read More</button>
                </div>
              </div>

              <div className="animate-slide-up delay-300 service-card" style={{ background: 'white', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', overflow: 'hidden' }}>
                <img src={riskImg} alt="Risk Advisory" style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
                <div style={{ padding: '20px' }}>
                  <h3>Risk Advisory & Internal Audits</h3>
                  <p style={{ marginBottom: '15px' }}>Identifying operational risks and implementing robust internal controls to safeguard your assets.</p>
                  <button className="btn btn-outline" onClick={() => setCurrentPage('service-risk')}>Read More</button>
                </div>
              </div>

              <div className="animate-slide-up delay-400 service-card" style={{ background: 'white', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', overflow: 'hidden' }}>
                <img src={registrationImg} alt="Company Registration" style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
                <div style={{ padding: '20px' }}>
                  <h3>Company Registration</h3>
                  <p style={{ marginBottom: '15px' }}>End-to-end support for business incorporation, annual filings, and secretarial compliance.</p>
                  <button className="btn btn-outline" onClick={() => setCurrentPage('service-compliance')}>Read More</button>
                </div>
              </div>

              <div className="animate-slide-up delay-400 service-card" style={{ background: 'white', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', overflow: 'hidden' }}>
                <div style={{ height: '200px', background: '#f0f0f0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <span style={{ fontSize: '3rem', color: '#003366' }}>⚖️</span>
                </div>
                <div style={{ padding: '20px' }}>
                  <h3 style={{ color: '#003366', marginBottom: '10px' }}>Legal Notice</h3>
                  <p>Drafting and responding to legal notices for recovery of dues, breach of contract, and other civil matters.</p>
                </div>
              </div>

              <div className="animate-slide-up delay-400 service-card" style={{ background: 'white', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', overflow: 'hidden' }}>
                <div style={{ height: '200px', background: '#f0f0f0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <span style={{ fontSize: '3rem', color: '#003366' }}>📜</span>
                </div>
                <div style={{ padding: '20px' }}>
                  <h3 style={{ color: '#003366', marginBottom: '10px' }}>Accounting Law</h3>
                  <p>Expert advisory on accounting standards, financial reporting frameworks, and compliance with corporate laws.</p>
                </div>
              </div>

            </div>
          </div>
        );
      case 'service-statutory':
        return (
          <div className="container animate-fade-in" style={{ padding: '40px 0' }}>
            <button className="btn" onClick={() => setCurrentPage('services')} style={{ marginBottom: '20px', paddingLeft: 0 }}>&larr; Back to Services</button>
            <h1>Statutory Audits</h1>
            <img src={statutoryImg} alt="Statutory Audit" style={{ width: '100%', maxHeight: '400px', objectFit: 'cover', borderRadius: '8px', margin: '20px 0' }} />
            <div className="animate-slide-up delay-100">
              <p>Our statutory audit services are designed to provide stakeholders with a true and fair view of the company's financial position. We strictly adhere to International Financial Reporting Standards (IFRS) and local regulations.</p>
              <h3 style={{ marginTop: '20px' }}>Key Features:</h3>
              <ul style={{ listStyle: 'disc', paddingLeft: '20px', marginTop: '10px' }}>
                <li>Compliance with Companies Act and other relevant laws.</li>
                <li>Detailed verification of financial statements.</li>
                <li>Identification of internal control weaknesses.</li>
                <li>Independent auditor's report.</li>
              </ul>
            </div>
          </div>
        );
      case 'service-tax':
        return (
          <div className="container animate-fade-in" style={{ padding: '40px 0' }}>
            <button className="btn" onClick={() => setCurrentPage('services')} style={{ marginBottom: '20px', paddingLeft: 0 }}>&larr; Back to Services</button>
            <h1>Tax Consultancy & Filing</h1>
            <img src={taxImg} alt="Tax Consultancy" style={{ width: '100%', maxHeight: '400px', objectFit: 'cover', borderRadius: '8px', margin: '20px 0' }} />
            <div className="animate-slide-up delay-100">
              <p>We offer comprehensive tax solutions to help you navigate the complex tax landscape. Our goal is to ensure compliance while optimizing your tax efficiency.</p>
              <h3 style={{ marginTop: '20px' }}>Our Services Include:</h3>
              <ul style={{ listStyle: 'disc', paddingLeft: '20px', marginTop: '10px' }}>
                <li>Corporate and Personal Tax Planning.</li>
                <li>GST Registration and Filing.</li>
                <li>Income Tax Return (ITR) Filing.</li>
                <li>Handling Tax Notices and Assessments.</li>
              </ul>
            </div>
          </div>
        );
      case 'service-risk':
        return (
          <div className="container animate-fade-in" style={{ padding: '40px 0' }}>
            <button className="btn" onClick={() => setCurrentPage('services')} style={{ marginBottom: '20px', paddingLeft: 0 }}>&larr; Back to Services</button>
            <h1>Risk Advisory & Internal Audits</h1>
            <img src={riskImg} alt="Risk Advisory" style={{ width: '100%', maxHeight: '400px', objectFit: 'cover', borderRadius: '8px', margin: '20px 0' }} />
            <div className="animate-slide-up delay-100">
              <p>In today's volatile business environment, managing risk is crucial. Our risk advisory services help you identify, assess, and mitigate risks effectively.</p>
              <h3 style={{ marginTop: '20px' }}>What We Offer:</h3>
              <ul style={{ listStyle: 'disc', paddingLeft: '20px', marginTop: '10px' }}>
                <li>Internal Audit Services.</li>
                <li>Standard Operating Procedures (SOP) Development.</li>
                <li>Fraud Investigation and Prevention.</li>
                <li>IT Risk Assessment.</li>
              </ul>
            </div>
          </div>
        );
      case 'service-compliance':
        return (
          <div className="container animate-fade-in" style={{ padding: '40px 0' }}>
            <button className="btn" onClick={() => setCurrentPage('services')} style={{ marginBottom: '20px', paddingLeft: 0 }}>&larr; Back to Services</button>
            <h1>Company Registration & Compliance</h1>
            <img src={registrationImg} alt="Company Registration" style={{ width: '100%', maxHeight: '400px', objectFit: 'cover', borderRadius: '8px', margin: '20px 0' }} />
            <div className="animate-slide-up delay-100">
              <p>Starting a business requires the right legal structure. We assist you in every step of your business journey, from incorporation to annual compliance.</p>
              <h3 style={{ marginTop: '20px' }}>Services:</h3>
              <ul style={{ listStyle: 'disc', paddingLeft: '20px', marginTop: '10px' }}>
                <li>Private Limited / LLP / Partnership Registration.</li>
                <li>ROC Annual Filings.</li>
                <li>Secretarial Audits.</li>
                <li>Business License Approvals.</li>
              </ul>
            </div>
          </div>
        );




      case 'about':
        return (
          <div className="container animate-fade-in" style={{ padding: '40px 0' }}>
            <div className="grid-container" style={{ alignItems: 'center', marginBottom: '60px' }}>
              <div className="animate-slide-up">
                <h1 className="animate-zoom-in">About Us</h1>
                <p style={{ marginTop: '20px', fontSize: '1.1rem' }}>
                  Ansari & Co Auditor has been a trusted name in the financial sector since 2010. We are dedicated to delivering excellence in financial reporting, assurance, and strategic advisory.
                </p>
                <p style={{ marginTop: '15px' }}>
                  <strong>Our Mission:</strong> To empower businesses with the financial clarity and integrity they need to grow confidently. We believe in accuracy, transparency, and building long-term partnerships with our clients.
                </p>
                <div style={{ marginTop: '20px', padding: '20px', background: 'white', borderRadius: '8px', borderLeft: '4px solid #DAA520', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                  <h3 style={{ color: '#003366', marginBottom: '10px' }}>Our Vision</h3>
                  <p>To be the most preferred auditing and financial advisory firm, known for our unwavering commitment to quality and client success.</p>
                </div>
              </div>
              <div className="animate-slide-up delay-200">
                <img src={aboutTeamImg} alt="Our Team" className="animate-float" style={{ width: '100%', borderRadius: '8px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }} />
              </div>
            </div>

            <div className="animate-slide-up delay-300">
              <h2 style={{ textAlign: 'center', marginBottom: '40px' }}>Meet Our Experts</h2>
              <div className="grid-container">
                <div className="card service-card" style={{ textAlign: 'center' }}>
                  <img src={expertAnsariImg} alt="Mr. Ansari" style={{ width: '120px', height: '120px', borderRadius: '50%', objectFit: 'cover', margin: '0 auto 15px', border: '3px solid #DAA520' }} />
                  <h3>Mr. Ansari</h3>
                  <p style={{ color: 'var(--secondary-color)', fontWeight: 'bold' }}>Senior Auditor</p>
                  <p style={{ fontSize: '0.9rem', marginTop: '10px' }}>Over 15 years of experience in statutory audits and financial compliance. Fellow Chartered Accountant.</p>
                </div>
                <div className="card service-card" style={{ textAlign: 'center' }}>
                  <img src={expertSharmaImg} alt="Ms. Sharma" style={{ width: '120px', height: '120px', borderRadius: '50%', objectFit: 'cover', margin: '0 auto 15px', border: '3px solid #DAA520' }} />
                  <h3>Ms. Sharma</h3>
                  <p style={{ color: 'var(--secondary-color)', fontWeight: 'bold' }}>Tax Consultant</p>
                  <p style={{ fontSize: '0.9rem', marginTop: '10px' }}>Expert in corporate tax planning and GST regulations. Former tax officer.</p>
                </div>
                <div className="card service-card" style={{ textAlign: 'center' }}>
                  <div style={{ width: '120px', height: '120px', background: '#ddd', borderRadius: '50%', margin: '0 auto 15px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', color: '#666', border: '3px solid #DAA520' }}>R</div>
                  <h3>Mr. Raj</h3>
                  <p style={{ color: 'var(--secondary-color)', fontWeight: 'bold' }}>Risk Advisor</p>
                  <p style={{ fontSize: '0.9rem', marginTop: '10px' }}>Specializes in internal audits and risk mitigation strategies. Certified Internal Auditor.</p>
                </div>
              </div>
            </div>
          </div>
        );
      case 'contact':
        return (
          <div className="container animate-fade-in" style={{ padding: '40px 0' }}>
            <h1>Contact Us</h1>
            <div className="animate-slide-up grid-container">

              {/* Contact Info & Map */}
              <div>
                <div style={{ background: 'white', padding: '30px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', marginBottom: '30px' }}>
                  <h3>Get in Touch</h3>
                  <p style={{ marginTop: '15px' }}><strong>Address:</strong><br />123 Business Rd, Finance City, India</p>
                  <p style={{ marginTop: '10px' }}><strong>Phone:</strong><br />+91 9342497791</p>
                  <p style={{ marginTop: '10px' }}><strong>Email:</strong><br />thameemulansari0503@gmail.com</p>
                </div>

                <div style={{ borderRadius: '8px', overflow: 'hidden', height: '300px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.0000000000005!2d80.0!3d13.0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTPCsDAwJzAwLjAiTiA4MMKwMDAnMDAuMCJF!5e0!3m2!1sen!2sin!4v1600000000000!5m2!1sen!2sin"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    title="Office Location"
                  ></iframe>
                </div>
              </div>

              {/* Contact Form */}
              <div style={{ background: 'white', padding: '30px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                <h3 style={{ marginBottom: '20px' }}>Send us a Message</h3>
                <ContactForm />
              </div>

            </div>
          </div>
        );
      default:
        return <div>Page not found</div>;
    }
  };

  return (
    <Layout currentPage={currentPage} setCurrentPage={setCurrentPage}>
      {renderPage()}

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/919342497791"
        target="_blank"
        rel="noopener noreferrer"
        style={{
          position: 'fixed',
          bottom: '30px',
          right: '30px',
          backgroundColor: '#25D366',
          color: 'white',
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '30px',
          boxShadow: '0 4px 10px rgba(0,0,0,0.3)',
          zIndex: 1000,
          transition: 'transform 0.3s ease'
        }}
        onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
        onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
      >
        <i className="fa fa-whatsapp"></i>
        {/* Fallback if FontAwesome isn't loaded, using SVG icon */}
        <svg viewBox="0 0 24 24" width="32" height="32" fill="currentColor">
          <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.669-.699c.968.574 2.074.881 3.243.881h.002c3.181 0 5.768-2.586 5.768-5.766.001-3.18-2.587-5.767-5.768-5.767zm6.551 5.766c0 3.61-2.938 6.549-6.549 6.549-1.078 0-2.104-.277-3.013-.76l-3.374.885.899-3.285c-.554-.975-.876-2.087-.876-3.289v-.003c0-3.61 2.939-6.549 6.55-6.549 3.61 0 6.549 2.939 6.549 6.549zm-9.736 3.285l-.153-.243c-.637-1.01-1.017-1.979-1.017-3.277v-.003c.001-2.747 2.236-4.982 4.984-4.982 2.746 0 4.982 2.235 4.982 4.982-.001 2.747-2.236 4.982-4.982 4.982-.928 0-1.812-.248-2.603-.69l-.217-.123-1.941.509.524-1.913z" />
        </svg>
      </a>
    </Layout>
  )
}

export default App
