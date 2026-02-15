
import { useState, useRef } from 'react';
import { Modal, ModalHeader, ModalContent, ModalFooter, Button, Input } from '@repo/ui';
import { API_BASE_URL } from '@repo/utils';

interface MediaDirectory {
    id: number;
    name: string;
}

interface MediaUploadModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: () => void;
    directories: MediaDirectory[];
}

export const MediaUploadModal = ({ isOpen, onClose, onSuccess, directories }: MediaUploadModalProps) => {
    const [name, setName] = useState('');
    const [directoryId, setDirectoryId] = useState('');
    const [file, setFile] = useState<File | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (!name || !directoryId || !file) {
            setError('All fields are required');
            return;
        }

        setLoading(true);

        try {
            const formData = new FormData();
            formData.append('name', name);
            formData.append('media_directory_id', directoryId);
            formData.append('file', file);

            const token = localStorage.getItem('adminToken');
            const response = await fetch(`${API_BASE_URL}/admin/media-files/`, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`
                },
                body: formData
            });

            if (!response.ok) {
                const data = await response.json();
                throw new Error(data.message || 'Upload failed');
            }

            // Reset form
            setName('');
            setDirectoryId('');
            setFile(null);
            if (fileInputRef.current) fileInputRef.current.value = '';

            onSuccess();
            onClose();

        } catch (err) {
            setError(err instanceof Error ? err.message : 'Upload failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose}>
            <ModalHeader onClose={onClose}>Upload Media</ModalHeader>
            <form onSubmit={handleSubmit}>
                <ModalContent>
                    <div className="space-y-4">
                        {error && (
                            <div className="p-3 bg-red-50 text-red-700 rounded-lg text-sm">
                                {error}
                            </div>
                        )}

                        <Input
                            label="Name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="File name"
                            required
                        />

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Directory <span className="text-red-500">*</span>
                            </label>
                            <select
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white"
                                value={directoryId}
                                onChange={(e) => setDirectoryId(e.target.value)}
                                required
                            >
                                <option value="">Select a directory</option>
                                {directories.map(dir => (
                                    <option key={dir.id} value={dir.id}>{dir.name}</option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                File <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="file"
                                ref={fileInputRef}
                                onChange={(e) => setFile(e.target.files?.[0] || null)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                                required
                            />
                        </div>
                    </div>
                </ModalContent>
                <ModalFooter>
                    <Button variant="outline" onClick={onClose} type="button">Cancel</Button>
                    <Button variant="primary" type="submit" disabled={loading}>
                        {loading ? 'Uploading...' : 'Upload'}
                    </Button>
                </ModalFooter>
            </form>
        </Modal>
    );
};
