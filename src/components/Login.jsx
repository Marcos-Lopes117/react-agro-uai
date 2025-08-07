// src/components/Login.jsx

import React, { useState } from 'react';
import './Login.css';
import logo from '../assets/logo.png';

// Recebe a nova prop 'onLoginSuccess'
function Login({ onToggleComponent, onLoginSuccess }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();

        const users = JSON.parse(localStorage.getItem('users')) || [];

        const user = users.find(
            (u) => u.email === email && u.password === password
        );

        if (user) {
            // Login bem-sucedido!
            setMessage('Login realizado com sucesso!');
            console.log('Bem-vindo,', user.name);

            // Limpa os campos
            setEmail('');
            setPassword('');

            // Chama a função passada pelo App.jsx para mudar o estado de login
            onLoginSuccess();
        } else {
            setMessage('E-mail ou senha incorretos.');
        }
    };

    return (
        <div className="login-container">
            <div className="login-box">
                <div className="logo-container">
                    <img src={logo} alt="Logo AgroUai" className="logo" />
                    <h2>Agro-uAI</h2>
                    <h2 className="login-title"><strong>Login</strong></h2>
                </div>
                

                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label htmlFor="email">E-mail</label>
                        <input
                            type="email"
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <div className="input-group">
                        <label htmlFor="password">Senha</label>
                        <input
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                    <button type="submit">Entrar</button>
                </form>

                {message && <p className={`message ${message.includes('sucesso') ? 'success' : 'error'}`}>{message}</p>}

                <p className="link">
                    Não tem uma conta?{' '}
                    <button onClick={onToggleComponent} className="link-button">
                        Cadastre-se
                    </button>
                </p>
            </div>
        </div>
    );
}

export default Login;