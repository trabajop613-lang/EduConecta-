import React, { useState, useEffect } from 'react';
import { ScheduleItem } from '../../types';
import { api } from '../../services/api';
import { CalendarIcon } from '../ui/Icons';

const Schedule: React.FC = () => {
    const [schedule, setSchedule] = useState<ScheduleItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchSchedule = async () => {
            try {
                const data = await api.getSchedule();
                setSchedule(data);
            } catch (err) {
                console.error(err);
            } finally {
                setIsLoading(false);
            }
        };
        fetchSchedule();
    }, []);

    return (
        <div className="space-y-6">
            <h2 className="text-3xl font-bold text-gray-800">Horarios y Salidas</h2>
            <div className="bg-white p-5 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold mb-4">Horario de Clases - Hoy</h3>
                {isLoading ? (
                    <p>Cargando horario...</p>
                ) : schedule.length > 0 ? (
                    <div className="space-y-3">
                        {schedule.map(item => (
                            <div key={item.id} className="flex items-center p-4 bg-gray-50 rounded-lg border border-gray-200">
                                <div className="w-24 text-center">
                                    <p className="font-bold text-blue-600 text-lg">{item.time.split(' - ')[0]}</p>
                                    <p className="text-sm text-gray-500">{item.time.split(' - ')[1]}</p>
                                </div>
                                <div className="border-l-2 border-blue-300 h-12 mx-4"></div>
                                <div className="flex-grow">
                                    <h4 className="font-semibold text-gray-800">{item.subject}</h4>
                                    <p className="text-sm text-gray-600">{item.teacher} - {item.location}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-10">
                        <CalendarIcon className="mx-auto h-12 w-12 text-gray-400" />
                        <h3 className="mt-2 text-sm font-medium text-gray-900">No hay horario disponible</h3>
                        <p className="mt-1 text-sm text-gray-500">Consulte con la administración.</p>
                    </div>
                )}
            </div>
            <p className="text-center text-gray-500 text-sm">El registro de entrada/salida a hogares se gestiona automáticamente con el check-in/check-out.</p>
        </div>
    );
};

export default Schedule;
