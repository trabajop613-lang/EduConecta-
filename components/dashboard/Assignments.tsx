import React, { useState, useEffect, useContext } from 'react';
import { Assignment, Role } from '../../types';
import { AuthContext } from '../../context/AuthContext';
import { api } from '../../services/api';
import { PlusCircleIcon, BookOpenIcon } from '../ui/Icons';

const AssignmentCard: React.FC<{ assignment: Assignment }> = ({ assignment }) => {
    const dueDate = new Date(assignment.dueDate);
    const isPastDue = dueDate < new Date();
    return (
        <div className="bg-white p-5 rounded-lg shadow-md border-l-4 border-blue-500">
            <div className="flex justify-between items-start">
                <div>
                    <h4 className="font-bold text-lg text-gray-800">{assignment.title}</h4>
                    <p className="text-sm text-gray-500">{assignment.subject} - Prof. {assignment.teacher}</p>
                </div>
                <span className={`px-3 py-1 text-sm font-semibold rounded-full ${isPastDue ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'}`}>
                    Vence: {dueDate.toLocaleDateString()}
                </span>
            </div>
            <p className="text-gray-700 mt-3">{assignment.description}</p>
        </div>
    );
};


const Assignments: React.FC = () => {
    const [assignments, setAssignments] = useState<Assignment[]>([]);
    const [subjects, setSubjects] = useState<string[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [showTaskForm, setShowTaskForm] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const { currentUser } = useContext(AuthContext);

    // Form state
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [dueDate, setDueDate] = useState('');
    const [subject, setSubject] = useState('');

    useEffect(() => {
        const fetchData = async () => {
            try {
                setIsLoading(true);
                const [assignmentsData, subjectsData] = await Promise.all([
                    api.getAssignments(),
                    api.getSubjects()
                ]);
                setAssignments(assignmentsData);
                setSubjects(subjectsData);
                if (subjectsData.length > 0) {
                    setSubject(subjectsData[0]);
                }
            } catch (err) {
                console.error(err);
            } finally {
                setIsLoading(false);
            }
        };
        fetchData();
    }, []);

    const handleCreateTask = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!currentUser || !title || !description || !dueDate || !subject) return;

        setIsSubmitting(true);
        try {
            const newTask = await api.createTask({
                title,
                description,
                dueDate: new Date(dueDate),
                subject,
                teacher: currentUser.name,
            });
            setAssignments([...assignments, newTask].sort((a,b) => a.dueDate.getTime() - b.dueDate.getTime()));
            // Reset form
            setTitle('');
            setDescription('');
            setDueDate('');
            setShowTaskForm(false);
        } catch (err) {
            console.error(err);
        } finally {
            setIsSubmitting(false);
        }
    };
    
    const canCreate = currentUser?.role === Role.Admin || currentUser?.role === Role.Teacher;

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-3xl font-bold text-gray-800">Tareas</h2>
                {canCreate && (
                    <button
                        onClick={() => setShowTaskForm(!showTaskForm)}
                        className="flex items-center space-x-2 bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-blue-700 transition duration-300 shadow-sm"
                    >
                        <PlusCircleIcon className="w-5 h-5"/>
                        <span>{showTaskForm ? 'Cancelar' : 'Nueva Tarea'}</span>
                    </button>
                )}
            </div>

            {canCreate && showTaskForm && (
                <form onSubmit={handleCreateTask} className="bg-white p-5 rounded-lg shadow-md space-y-4">
                    <h3 className="text-lg font-semibold">Crear nueva tarea</h3>
                    <input type="text" value={title} onChange={e => setTitle(e.target.value)} placeholder="Título de la tarea" required className="w-full p-2 border border-gray-300 rounded-md" />
                    <textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="Descripción" required className="w-full p-2 border border-gray-300 rounded-md" rows={3}></textarea>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <input type="date" value={dueDate} onChange={e => setDueDate(e.target.value)} required className="w-full p-2 border border-gray-300 rounded-md" />
                        <select value={subject} onChange={e => setSubject(e.target.value)} required className="w-full p-2 border border-gray-300 rounded-md">
                            {subjects.map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                    </div>
                    <div className="flex justify-end">
                        <button type="submit" disabled={isSubmitting} className="bg-green-600 text-white font-semibold py-2 px-5 rounded-lg hover:bg-green-700 transition disabled:bg-green-300">
                            {isSubmitting ? 'Creando...' : 'Crear Tarea'}
                        </button>
                    </div>
                </form>
            )}

            {isLoading ? <p>Cargando tareas...</p> : (
                assignments.length > 0 ? (
                    <div className="space-y-4">
                        {assignments.map(ass => <AssignmentCard key={ass.id} assignment={ass} />)}
                    </div>
                ) : (
                    <div className="text-center py-10 bg-white rounded-lg shadow-md">
                        <BookOpenIcon className="mx-auto h-12 w-12 text-gray-400" />
                        <h3 className="mt-2 text-sm font-medium text-gray-900">No hay tareas</h3>
                        <p className="mt-1 text-sm text-gray-500">¡Todo está al día por ahora!</p>
                    </div>
                )
            )}
        </div>
    );
};

export default Assignments;
