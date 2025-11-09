import React, { useState, useCallback, useMemo } from 'react';
import { AuthContext } from './context/AuthContext';
import { User, Role } from './types';
import LandingPage from './components/LandingPage';
import LoginPage from './components/LoginPage';
import Dashboard from './components/Dashboard';
import { api } from './services/api';

const App: React.FC = () => {
    const [currentUser, setCurrentUser] = useState<User | null>(null);
    const [view, setView] = useState<'landing' | 'login'>('landing');

    const login = useCallback(async (username: string, role: Role, password?: string) => {
        const user = await api.login(username, role, password);
        if (user) {
            setCurrentUser(user);
        }
        return user;
    }, []);

    const logout = useCallback(() => {
        setCurrentUser(null);
        setView('landing'); // Reset view on logout for a consistent user experience
    }, []);

    const authContextValue = useMemo(() => ({
        currentUser,
        login,
        logout
    }), [currentUser, login, logout]);

    const renderContent = () => {
        if (currentUser) {
            return <Dashboard />;
        }
        if (view === 'login') {
            return <LoginPage onBack={() => setView('landing')} />;
        }
        return <LandingPage onShowLogin={() => setView('login')} />;
    };

    return (
        <AuthContext.Provider value={authContextValue}>
            {renderContent()}
        </AuthContext.Provider>
    );
};

export default App;