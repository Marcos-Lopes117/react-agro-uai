// src/components/Register.jsx

import React, { useState } from 'react';
import './Register.css';
import logo from '../assets/logo.png';

function Register({ onToggleComponent }) {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();

        const newUser = { name, email, password };
        const existingUsers = JSON.parse(localStorage.getItem('users')) || [];

        const emailExists = existingUsers.some(user => user.email === email);
        if (emailExists) {
            setMessage('Este e-mail já está cadastrado. Tente outro.');
            return;
        }

        existingUsers.push(newUser);
        localStorage.setItem('users', JSON.stringify(existingUsers));

        // Exibe a mensagem de sucesso
        setMessage('Cadastro realizado com sucesso! Redirecionando para o login...');

        // Limpa o formulário após o cadastro
        setName('');
        setEmail('');
        setPassword('');

        // Chama a função passada pelo App.jsx após um pequeno delay para o usuário ver a mensagem
        setTimeout(() => {
            onToggleComponent();
        }, 2000); // Redireciona após 2 segundos
    };

    return (
        <div className="register-container">
            <div className="register-box">
                <div className="logo-container">
                    <img src={logo} alt="Logo AgroUai" className="logo" />
                    <h2>Agro-uAI</h2>
                    <h2 className="register-title"><strong>Registro</strong></h2>
                </div>
                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label htmlFor="name">Nome</label>
                        <input
                            type="text"
                            id="name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                    </div>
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
                    <button type="submit">Cadastrar</button>
                </form>
                {message && <p className="message">{message}</p>}
                <p className="link">
                    Já tem uma conta?{' '}
                    <button onClick={onToggleComponent} className="link-button">
                        Faça Login
                    </button>
                </p>
            </div>
        </div>
    );
}

export default Register;