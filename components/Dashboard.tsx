import React, { useState, useContext, ReactNode } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Role } from '../types';
import { MegaphoneIcon, BookOpenIcon, ClockIcon, CalendarIcon, BarChartIcon, LogOutIcon } from './ui/Icons';
import Announcements from './dashboard/Announcements';
import Assignments from './dashboard/Assignments';
import Attendance from './dashboard/Attendance';
import Schedule from './dashboard/Schedule';
import Reports from './dashboard/Reports';


type Section = 'announcements' | 'assignments' | 'attendance' | 'schedule' | 'reports';

const Dashboard: React.FC = () => {
    const [activeSection, setActiveSection] = useState<Section>('announcements');
    const { currentUser, logout } = useContext(AuthContext);

    if (!currentUser) {
        return null;
    }

    const navItems: { id: Section; label: string; icon: ReactNode; roles: Role[] }[] = [
        { id: 'announcements', label: 'Anuncios', icon: <MegaphoneIcon className="w-5 h-5" />, roles: [Role.Admin, Role.Teacher, Role.Student] },
        { id: 'assignments', label: 'Tareas', icon: <BookOpenIcon className="w-5 h-5" />, roles: [Role.Admin, Role.Teacher, Role.Student] },
        { id: 'attendance', label: 'Asistencia', icon: <ClockIcon className="w-5 h-5" />, roles: [Role.Admin, Role.Teacher, Role.Student] },
        { id: 'schedule', label: 'Horarios', icon: <CalendarIcon className="w-5 h-5" />, roles: [Role.Admin, Role.Teacher, Role.Student] },
        { id: 'reports', label: 'Reportes', icon: <BarChartIcon className="w-5 h-5" />, roles: [Role.Admin, Role.Teacher] },
    ];

    const renderSection = () => {
        switch (activeSection) {
            case 'announcements': return <Announcements />;
            case 'assignments': return <Assignments />;
            case 'attendance': return <Attendance />;
            case 'schedule': return <Schedule />;
            case 'reports': return <Reports />;
            default: return <Announcements />;
        }
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <header className="bg-white shadow-md sticky top-0 z-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <div className="flex items-center space-x-4">
                            <h1 className="text-2xl font-bold text-blue-600">🎓 EduConecta</h1>
                            <div className="hidden md:block">
                                <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">{currentUser.institution}</span>
                            </div>
                        </div>
                        <div className="flex items-center">
                            <span className="hidden sm:inline text-gray-700 mr-4">Bienvenido/a, <strong>{currentUser.name}</strong></span>
                            <button onClick={logout} className="p-2 rounded-full text-gray-500 hover:bg-gray-100 hover:text-gray-700 transition" title="Salir">
                                <LogOutIcon className="w-6 h-6" />
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:flex md:space-x-8">
                <aside className="md:w-1/4 lg:w-1/5 mb-8 md:mb-0">
                    <nav className="space-y-2">
                        {navItems
                            .filter(item => item.roles.includes(currentUser.role))
                            .map((item) => (
                                <button
                                    key={item.id}
                                    onClick={() => setActiveSection(item.id)}
                                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left font-medium transition ${
                                        activeSection === item.id 
                                        ? 'bg-blue-600 text-white shadow' 
                                        : 'text-gray-600 hover:bg-gray-200 hover:text-gray-900'
                                    }`}
                                >
                                    {item.icon}
                                    <span>{item.label}</span>
                                </button>
                            ))}
                    </nav>
                </aside>

                <main className="md:w-3/4 lg:w-4/5">
                    {renderSection()}
                </main>
            </div>
        </div>
    );
};

export default Dashboard;
