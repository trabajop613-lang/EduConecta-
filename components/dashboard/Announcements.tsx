import React, { useState, useEffect, useContext } from 'react';
import { Announcement, Role } from '../../types';
import { AuthContext } from '../../context/AuthContext';
import { api } from '../../services/api';
import { PlusCircleIcon } from '../ui/Icons';

const AnnouncementCard: React.FC<{ announcement: Announcement }> = ({ announcement }) => {
    const roleColor = {
        [Role.Admin]: 'bg-red-100 text-red-800',
        [Role.Teacher]: 'bg-blue-100 text-blue-800',
        [Role.Student]: 'bg-gray-100 text-gray-800',
    };
    return (
        <div className="bg-white rounded-lg shadow-md overflow-hidden p-5">
            <div className="flex items-center mb-3">
                <div className="flex-shrink-0 h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center font-bold text-gray-600">
                    {announcement.author.charAt(0)}
                </div>
                <div className="ml-4">
                    <p className="font-semibold text-gray-900">{announcement.author}</p>
                    <div className="flex items-center text-sm text-gray-500">
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${roleColor[announcement.authorRole]}`}>{announcement.authorRole}</span>
                        <span className="mx-1.5">&middot;</span>
                        <span>{new Date(announcement.timestamp).toLocaleString()}</span>
                    </div>
                </div>
            </div>
            <p className="text-gray-700 whitespace-pre-wrap mb-4">{announcement.text}</p>
            {announcement.imageUrl && <img src={announcement.imageUrl} alt="Announcement" className="rounded-lg w-full object-cover mt-4 max-h-80" />}
        </div>
    );
};


const Announcements: React.FC = () => {
    const [announcements, setAnnouncements] = useState<Announcement[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [showPostForm, setShowPostForm] = useState(false);
    const [newAnnouncementText, setNewAnnouncementText] = useState('');
    const [isPosting, setIsPosting] = useState(false);
    const [error, setError] = useState('');

    const { currentUser } = useContext(AuthContext);

    useEffect(() => {
        const fetchAnnouncements = async () => {
            try {
                const data = await api.getAnnouncements();
                setAnnouncements(data);
            } catch (err) {
                console.error(err);
                setError('No se pudieron cargar los anuncios.');
            } finally {
                setIsLoading(false);
            }
        };
        fetchAnnouncements();
    }, []);

    const handlePostAnnouncement = async () => {
        if (!newAnnouncementText.trim() || !currentUser) return;
        setIsPosting(true);
        setError('');

        const result = await api.postAnnouncement({
            author: currentUser.name,
            authorRole: currentUser.role,
            text: newAnnouncementText,
        });

        if (result.success && result.announcement) {
            setAnnouncements([result.announcement, ...announcements]);
            setNewAnnouncementText('');
            setShowPostForm(false);
        } else {
            setError(result.message);
        }
        setIsPosting(false);
    };

    const canPost = currentUser?.role === Role.Admin || currentUser?.role === Role.Teacher;

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-3xl font-bold text-gray-800">Anuncios y Noticias</h2>
                {canPost && (
                    <button
                        onClick={() => setShowPostForm(!showPostForm)}
                        className="flex items-center space-x-2 bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-blue-700 transition duration-300 shadow-sm"
                    >
                        <PlusCircleIcon className="w-5 h-5"/>
                        <span>{showPostForm ? 'Cancelar' : 'Publicar Nuevo'}</span>
                    </button>
                )}
            </div>

            {canPost && showPostForm && (
                <div className="bg-white p-5 rounded-lg shadow-md">
                    <h3 className="text-lg font-semibold mb-3">Crear un nuevo anuncio</h3>
                    <textarea
                        value={newAnnouncementText}
                        onChange={(e) => setNewAnnouncementText(e.target.value)}
                        placeholder="Escribe el anuncio (ej. La maestra Elsy no pudo asistir hoy)"
                        className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                        rows={4}
                    />
                    {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
                    <div className="flex justify-end mt-3">
                        <button
                            onClick={handlePostAnnouncement}
                            disabled={isPosting || !newAnnouncementText.trim()}
                            className="bg-green-600 text-white font-semibold py-2 px-5 rounded-lg hover:bg-green-700 transition disabled:bg-green-300"
                        >
                            {isPosting ? 'Publicando...' : 'Publicar'}
                        </button>
                    </div>
                </div>
            )}
            
            {isLoading ? (
                <p>Cargando anuncios...</p>
            ) : (
                <div className="space-y-5">
                    {announcements.map(ann => <AnnouncementCard key={ann.id} announcement={ann} />)}
                </div>
            )}
        </div>
    );
};

export default Announcements;
