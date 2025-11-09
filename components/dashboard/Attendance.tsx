import React, { useState, useEffect, useContext } from 'react';
import QRCode from 'react-qr-code';
import { AuthContext } from '../../context/AuthContext';
import { Role, AttendanceRecord } from '../../types';
import { api } from '../../services/api';
import { QrCodeIcon, LogOutIcon } from '../ui/Icons';

const Attendance: React.FC = () => {
    const [attendanceList, setAttendanceList] = useState<AttendanceRecord[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [showQR, setShowQR] = useState(false);
    const [qrValue, setQrValue] = useState('');
    const [locationStatus, setLocationStatus] = useState('');
    const [actionMessage, setActionMessage] = useState('');
    const [myAttendanceRecord, setMyAttendanceRecord] = useState<AttendanceRecord | null>(null);

    const { currentUser } = useContext(AuthContext);
    const isPrivilegedUser = currentUser?.role === Role.Admin || currentUser?.role === Role.Teacher;

    const fetchAttendance = async () => {
        setIsLoading(true);
        try {
            const data = await api.getAttendance();
            setAttendanceList(data);
            if(currentUser && currentUser.role === Role.Student) {
                const record = data.find(r => r.studentId === currentUser.id);
                setMyAttendanceRecord(record || null);
            }
        } catch (err) {
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };
    
    useEffect(() => {
        fetchAttendance();
    }, [currentUser]);

    const generateQR = () => {
        setLocationStatus('Obteniendo geolocalización...');
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const { latitude, longitude } = position.coords;
                const sessionData = {
                    sessionId: `session-${Date.now()}`,
                    institution: currentUser?.institution,
                    location: { latitude, longitude },
                    timestamp: new Date().toISOString()
                };
                setQrValue(JSON.stringify(sessionData));
                setShowQR(true);
                setLocationStatus('Geolocalización activada. El QR está listo.');
            },
            (error) => {
                console.error("Geolocation error:", error);
                setLocationStatus('Error: No se pudo obtener la geolocalización. El QR no puede ser generado.');
                setShowQR(false);
            }
        );
    };

    const handleCheckIn = async () => {
        if (!currentUser || currentUser.role !== Role.Student) return;
        setActionMessage('Procesando check-in...');
        try {
            const updatedRecord = await api.checkIn(currentUser.id, currentUser.name);
            if (updatedRecord) {
                setActionMessage('Check-in exitoso. Asistencia registrada.');
                await fetchAttendance();
            } else {
                setActionMessage('Error: No se pudo registrar el check-in.');
            }
        } catch (error) {
            setActionMessage('Error de red al intentar registrar el check-in.');
        } finally {
            setTimeout(() => setActionMessage(''), 3000);
        }
    };

    const handleCheckOut = async () => {
        if (!currentUser || currentUser.role !== Role.Student) return;
        setActionMessage('Procesando check-out...');
        try {
            const updatedRecord = await api.checkOut(currentUser.id);
            if (updatedRecord) {
                setActionMessage('Check-out exitoso.');
                await fetchAttendance();
            } else {
                setActionMessage('Error: No se pudo registrar el check-out.');
            }
        } catch (error) {
            setActionMessage('Error de red al intentar registrar el check-out.');
        } finally {
            setTimeout(() => setActionMessage(''), 3000);
        }
    };

    const renderStudentActions = () => {
        if (myAttendanceRecord?.checkInTime && !myAttendanceRecord.checkOutTime) {
            return (
                <button onClick={handleCheckOut} className="flex items-center space-x-2 bg-red-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-red-700 transition">
                    <LogOutIcon className="w-5 h-5"/>
                    <span>Registrar Salida</span>
                </button>
            );
        }
        if (!myAttendanceRecord?.checkInTime) {
            return (
                 <button onClick={handleCheckIn} className="flex items-center space-x-2 bg-green-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-green-700 transition">
                    <QrCodeIcon className="w-5 h-5"/>
                    <span>Registrar Entrada (Sim. Escaneo)</span>
                </button>
            );
        }
        return <p className="font-semibold text-green-700 bg-green-100 px-4 py-2 rounded-lg">¡Asistencia del día completada!</p>;
    }

    return (
        <div className="space-y-6">
            <h2 className="text-3xl font-bold text-gray-800">Registro de Asistencia</h2>
            
            <div className="bg-white p-5 rounded-lg shadow-md">
                <div className="flex flex-wrap gap-4 items-center">
                    {isPrivilegedUser ? (
                        <button onClick={generateQR} className="flex items-center space-x-2 bg-indigo-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-indigo-700 transition">
                            <QrCodeIcon className="w-5 h-5"/>
                            <span>Generar QR para Check-in</span>
                        </button>
                    ) : (
                        renderStudentActions()
                    )}
                </div>
                {actionMessage && <p className="text-gray-600 mt-4">{actionMessage}</p>}
                
                {isPrivilegedUser && showQR && (
                    <div className="mt-6 p-6 border-t text-center">
                        <div className="bg-white p-4 inline-block rounded-lg shadow-inner">
                          {qrValue && <QRCode value={qrValue} size={200} />}
                        </div>
                        <p className="mt-4 text-gray-600">{locationStatus}</p>
                        <p className="text-sm text-gray-500">Los estudiantes deben escanear este código para registrar su asistencia.</p>
                    </div>
                )}
            </div>

            <div className="bg-white p-5 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold mb-4">Lista de Asistencia de Hoy</h3>
                {isLoading ? <p>Cargando lista...</p> : (
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Estudiante</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Estado</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Hora de Entrada</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Hora de Salida</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {attendanceList.map(record => (
                                    <tr key={record.id}>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{record.studentName}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                                                record.status === 'present' ? 'bg-green-100 text-green-800' : 
                                                record.status === 'absent' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'
                                            }`}>
                                                {record.status === 'present' ? 'Presente' : 'Ausente'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{record.checkInTime ? new Date(record.checkInTime).toLocaleTimeString() : 'N/A'}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{record.checkOutTime ? new Date(record.checkOutTime).toLocaleTimeString() : 'N/A'}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Attendance;