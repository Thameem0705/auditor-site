import React from 'react';
import logo from '../assets/logo.jpg';

const Layout = ({ children, currentPage, setCurrentPage }) => {
    const navItems = [
        { name: 'Home', id: 'home' },
        { name: 'Services', id: 'services' },
        { name: 'About Us', id: 'about' },
        { name: 'Contact', id: 'contact' },
    ];

    return (
        <div className="app-container">
            <nav className="navbar">
                <div className="container">
                    <div className="logo">
                        <img src={logo} alt="Ansari & Co Auditor" style={{ height: '50px' }} />
                    </div>
                    <ul className="nav-links">
                        {navItems.map((item) => (
                            <li key={item.id}>
                                <a
                                    href={`#${item.id}`}
                                    className={currentPage === item.id ? 'active' : ''}
                                    onClick={(e) => {
                                        e.preventDefault();
                                        setCurrentPage(item.id);
                                    }}
                                >
                                    {item.name}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </nav>

            <main className="main-content">
                {children}
            </main>

            <footer className="footer">
                <div className="container footer-content">
                    <div className="footer-section">
                        <img src={logo} alt="Ansari & Co Auditor" style={{ height: '60px', marginBottom: '10px' }} />
                        <p>Professional auditing services for your business growth and compliance.</p>
                    </div>
                    <div className="footer-section">
                        <h3>Contact Info</h3>
                        <p>Email: thameemulansari0503@gmail.com</p>
                        <p>Phone: +91 9342497791</p>
                        <p>Address: 123 Business Rd, Finance City</p>
                    </div>
                    <div className="footer-section">
                        <h3>Quick Links</h3>
                        <ul>
                            <li><a href="#" onClick={() => setCurrentPage('home')}>Home</a></li>
                            <li><a href="#" onClick={() => setCurrentPage('services')}>Services</a></li>
                            <li><a href="#" onClick={() => setCurrentPage('contact')}>Contact</a></li>
                        </ul>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} Ansari & Co Auditor. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
};

export default Layout;
