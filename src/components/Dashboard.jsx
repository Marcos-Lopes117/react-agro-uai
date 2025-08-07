// src/components/Dashboard.jsx

import React from 'react';
import './Dashboard.css';
import logo from '../assets/logo.png';

// Recebe a função onLogout como uma prop do componente App
function Dashboard({ onLogout }) {
    const vercelAppUrl = "https://frontend-agrouai.vercel.app/";

    return (
        <div className="dashboard-layout">
            {/* Header */}
            <header className="dashboard-header">
                <div className="header-content">
                    <div className="header-logo">
                        <img src={logo} alt="Logo AgroUai" className="logo" />
                        <h1>AgroUai</h1>
                    </div>
                    <button onClick={onLogout} className="logout-button">
                        Sair
                    </button>
                </div>
            </header>

            {/* Main Content (onde o iframe está) */}
            <main className="dashboard-main-content">
                <iframe src={vercelAppUrl} title="AgroUai Chatbot" className="vercel-app-iframe" />
            </main>

            {/* Footer */}
            <footer className="dashboard-footer">
                <p>&copy; 2024 AgroUai. Todos os direitos reservados.</p>
            </footer>
        </div>
    );
}

export default Dashboard;