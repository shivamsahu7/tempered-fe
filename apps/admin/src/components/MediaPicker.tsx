
import { useState, useEffect } from 'react';
import { API_BASE_URL } from '@repo/utils';
import { Button } from '@repo/ui';

export interface MediaFile {
    id: number;
    name: string;
    path: string;
    mediaDirectoryId: number;
    file: string;
}

interface MediaResponse {
    message: string;
    data: MediaFile[];
    meta: {
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    };
}

interface MediaPickerProps {
    onSelect: (media: MediaFile) => void;
    onClose: () => void;
}

export const MediaPicker = ({ onSelect, onClose }: MediaPickerProps) => {
    const [files, setFiles] = useState<MediaFile[]>([]);
    const [page, setPage] = useState(1);
    const [loading, setLoading] = useState(false);
    const [hasMore, setHasMore] = useState(true);
    const [error, setError] = useState('');

    const fetchFiles = async (pageNum: number) => {
        setLoading(true);
        setError('');
        try {
            const token = localStorage.getItem('adminToken');
            const response = await fetch(`${API_BASE_URL}/admin/media-files/?page=${pageNum}&limit=12`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            if (!response.ok) {
                throw new Error('Failed to fetch media files');
            }

            const data: MediaResponse = await response.json();

            if (pageNum === 1) {
                setFiles(data.data);
            } else {
                setFiles(prev => [...prev, ...data.data]);
            }

            setHasMore(data.meta.page < data.meta.totalPages);
            setPage(pageNum);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to fetch media files');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchFiles(1);
    }, []);

    const loadMore = () => {
        if (!loading && hasMore) {
            fetchFiles(page + 1);
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[1050] p-4 animate-in fade-in duration-200">
            <div className="bg-white rounded-lg w-full max-w-4xl max-h-[90vh] flex flex-col shadow-xl animate-in slide-in-from-bottom-5 duration-300">
                <div className="p-4 border-b flex justify-between items-center">
                    <h2 className="text-xl font-bold">Select Media</h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-700 p-1 rounded hover:bg-gray-100">
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
                    {error && <div className="text-red-500 mb-4 p-3 bg-red-50 rounded">{error}</div>}

                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                        {files.map(file => (
                            <div
                                key={file.id}
                                className="cursor-pointer group relative aspect-square bg-gray-100 rounded-lg overflow-hidden border hover:border-blue-500 hover:ring-2 hover:ring-blue-500 transition-all"
                                onClick={() => onSelect(file)}
                                title={file.name}
                            >
                                {file.path ? (
                                    <img
                                        src={file.path}
                                        alt={file.name}
                                        className="w-full h-full object-cover group-hover:opacity-90 transition-opacity"
                                    />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-gray-400">
                                        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                        </svg>
                                    </div>
                                )}
                                <div className="absolute inset-x-0 bottom-0 bg-black bg-opacity-60 p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <p className="text-white text-xs truncate">{file.name}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {files.length === 0 && !loading && (
                        <div className="text-center py-12 text-gray-500 bg-gray-50 rounded border-2 border-dashed">
                            No media files found. Please upload some files first.
                        </div>
                    )}

                    {loading && (
                        <div className="flex justify-center py-8">
                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                        </div>
                    )}

                    {!loading && hasMore && (
                        <div className="flex justify-center mt-6">
                            <Button variant="outline" onClick={loadMore}>
                                Load More
                            </Button>
                        </div>
                    )}
                </div>
            </div>

            <style>{`
                .custom-scrollbar::-webkit-scrollbar {
                    width: 8px;
                }
                .custom-scrollbar::-webkit-scrollbar-track {
                    background: #f1f1f1;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb {
                    background: #d1d5db;
                    border-radius: 4px;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                    background: #9ca3af;
                }
            `}</style>
        </div>
    );
};
