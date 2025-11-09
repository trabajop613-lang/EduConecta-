import React, { useState, useEffect } from 'react';
import { AttendanceRecord } from '../../types';
import { api } from '../../services/api';
import { DownloadIcon, BarChartIcon } from '../ui/Icons';

const Reports: React.FC = () => {
    const [attendance, setAttendance] = useState<AttendanceRecord[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchAttendance = async () => {
            try {
                const data = await api.getAttendance();
                setAttendance(data);
            } catch(err) {
                console.error(err);
            } finally {
                setIsLoading(false);
            }
        }
        fetchAttendance();
    }, []);

    const exportToCSV = () => {
        const headers = ['ID', 'Nombre Estudiante', 'Hora Entrada', 'Hora Salida', 'Estado'];
        const rows = attendance.map(record => [
            `"${record.id}"`,
            `"${record.studentName}"`,
            `"${record.checkInTime ? new Date(record.checkInTime).toLocaleString() : 'N/A'}"`,
            `"${record.checkOutTime ? new Date(record.checkOutTime).toLocaleString() : 'N/A'}"`,
            `"${record.status}"`
        ].join(','));

        const csvContent = "data:text/csv;charset=utf-8," + [headers.join(','), ...rows].join('\n');
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", "reporte_asistencia.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const attendanceSummary = {
        present: attendance.filter(r => r.status === 'present').length,
        absent: attendance.filter(r => r.status === 'absent').length,
        total: attendance.length
    }

    return (
        <div className="space-y-6">
             <div className="flex justify-between items-center">
                <h2 className="text-3xl font-bold text-gray-800">Reportes</h2>
                <button
                    onClick={exportToCSV}
                    className="flex items-center space-x-2 bg-green-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-green-700 transition duration-300 shadow-sm"
                    disabled={isLoading || attendance.length === 0}
                >
                    <DownloadIcon className="w-5 h-5"/>
                    <span>Exportar CSV</span>
                </button>
            </div>

            {isLoading ? <p>Cargando datos del reporte...</p> : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-5 rounded-lg shadow-md text-center">
                    <h4 className="text-lg font-semibold text-gray-600">Total Estudiantes</h4>
                    <p className="text-4xl font-bold text-blue-600 mt-2">{attendanceSummary.total}</p>
                </div>
                <div className="bg-white p-5 rounded-lg shadow-md text-center">
                    <h4 className="text-lg font-semibold text-gray-600">Presentes Hoy</h4>
                    <p className="text-4xl font-bold text-green-600 mt-2">{attendanceSummary.present}</p>
                </div>
                <div className="bg-white p-5 rounded-lg shadow-md text-center">
                    <h4 className="text-lg font-semibold text-gray-600">Ausentes Hoy</h4>
                    <p className="text-4xl font-bold text-red-600 mt-2">{attendanceSummary.absent}</p>
                </div>
            </div>
            )}
             {attendance.length === 0 && !isLoading && (
                <div className="text-center py-10 bg-white rounded-lg shadow-md">
                    <BarChartIcon className="mx-auto h-12 w-12 text-gray-400" />
                    <h3 className="mt-2 text-sm font-medium text-gray-900">No hay datos para reportes</h3>
                    <p className="mt-1 text-sm text-gray-500">Los datos de asistencia aparecerán aquí.</p>
                </div>
             )}
        </div>
    );
};

export default Reports;