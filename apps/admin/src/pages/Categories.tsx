
import { useState, useEffect } from 'react';
import { API_BASE_URL } from '@repo/utils';
import { Card, Button } from '@repo/ui';
import { MediaPicker, MediaFile } from '../components/MediaPicker';

interface Category {
    id: number;
    name: string;
    mediaId: number | null;
    seoTitle: string | null;
    seoDescription: string | null;
    metaKeywords: string | null;
    image: string | null;
}

interface CategoryResponse {
    message: string;
    data: Category[];
    meta: {
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    };
}

export const Categories = () => {
    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
    const [submitting, setSubmitting] = useState(false);

    // Media Picker State
    const [showMediaPicker, setShowMediaPicker] = useState(false);
    const [selectedMedia, setSelectedMedia] = useState<MediaFile | null>(null);

    // Form State
    const [formData, setFormData] = useState({
        name: '',
        mediaId: '' as string | number,
        seoTitle: '',
        seoDescription: '',
        metaKeywords: '',
    });

    const fetchCategories = async () => {
        setLoading(true);
        setError('');
        try {
            const token = localStorage.getItem('adminToken');
            const response = await fetch(`${API_BASE_URL}/admin/categories/`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            if (!response.ok) {
                throw new Error('Failed to fetch categories');
            }

            const data: CategoryResponse = await response.json();
            setCategories(data.data);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to fetch categories');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCategories();
    }, []);

    const resetForm = () => {
        setFormData({
            name: '',
            mediaId: '',
            seoTitle: '',
            seoDescription: '',
            metaKeywords: '',
        });
        setSelectedMedia(null);
    };

    const handleCreate = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        setError('');

        try {
            const token = localStorage.getItem('adminToken');
            const body = {
                name: formData.name,
                media_id: formData.mediaId ? Number(formData.mediaId) : null,
                seo_title: formData.seoTitle,
                seo_description: formData.seoDescription,
                meta_keywords: formData.metaKeywords,
            };

            const response = await fetch(`${API_BASE_URL}/admin/categories/`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify(body),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Failed to create category');
            }

            setShowCreateModal(false);
            resetForm();
            fetchCategories();
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to create category');
        } finally {
            setSubmitting(false);
        }
    };

    const handleUpdate = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedCategory) return;

        setSubmitting(true);
        setError('');

        try {
            const token = localStorage.getItem('adminToken');
            const body = {
                name: formData.name,
                media_id: formData.mediaId ? Number(formData.mediaId) : null,
                seo_title: formData.seoTitle,
                seo_description: formData.seoDescription,
                meta_keywords: formData.metaKeywords,
            };

            const response = await fetch(`${API_BASE_URL}/admin/categories/${selectedCategory.id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify(body),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Failed to update category');
            }

            setShowEditModal(false);
            setSelectedCategory(null);
            resetForm();
            fetchCategories();
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to update category');
        } finally {
            setSubmitting(false);
        }
    };

    const handleDelete = async () => {
        if (!selectedCategory) return;

        setSubmitting(true);
        setError('');

        try {
            const token = localStorage.getItem('adminToken');
            const response = await fetch(`${API_BASE_URL}/admin/categories/${selectedCategory.id}`, {
                method: 'DELETE',
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Failed to delete category');
            }

            setShowDeleteModal(false);
            setSelectedCategory(null);
            fetchCategories();
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to delete category');
        } finally {
            setSubmitting(false);
        }
    };

    const openEditModal = (category: Category) => {
        setSelectedCategory(category);
        setFormData({
            name: category.name,
            mediaId: category.mediaId || '',
            seoTitle: category.seoTitle || '',
            seoDescription: category.seoDescription || '',
            metaKeywords: category.metaKeywords || '',
        });

        if (category.image) {
            setSelectedMedia({
                id: category.mediaId || 0,
                name: 'Current Image',
                path: category.image,
                mediaDirectoryId: 0,
                file: category.image
            });
        } else {
            setSelectedMedia(null);
        }
        setShowEditModal(true);
    };

    const openDeleteModal = (category: Category) => {
        setSelectedCategory(category);
        setShowDeleteModal(true);
    };

    const handleMediaSelect = (media: MediaFile) => {
        setFormData({ ...formData, mediaId: media.id });
        setSelectedMedia(media);
        setShowMediaPicker(false);
    };

    return (
        <div className="p-8">
            <div className="max-w-7xl mx-auto">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 mb-2">Categories</h1>
                        <p className="text-gray-600">Manage your categories</p>
                    </div>
                    <div>
                        <Button variant="primary" onClick={() => setShowCreateModal(true)}>
                            Add Category
                        </Button>
                    </div>
                </div>

                {error && (
                    <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-3 text-red-800">
                        <span>{error}</span>
                    </div>
                )}

                {loading ? (
                    <Card padding="lg">
                        <div className="flex items-center justify-center py-12">
                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                        </div>
                    </Card>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {categories.map((category) => (
                            <Card key={category.id} padding="lg" hover>
                                <div className="space-y-4">
                                    {category.image && (
                                        <div className="aspect-video w-full rounded-lg overflow-hidden bg-gray-100">
                                            <img
                                                src={category.image}
                                                alt={category.name}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                    )}
                                    <div className="flex justify-between items-start">
                                        <h3 className="text-lg font-semibold text-gray-900">{category.name}</h3>
                                        <div className="flex gap-2">
                                            <button
                                                onClick={() => openEditModal(category)}
                                                className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                                            >
                                                Edit
                                            </button>
                                            <button
                                                onClick={() => openDeleteModal(category)}
                                                className="text-red-600 hover:text-red-800 text-sm font-medium"
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    </div>

                                    <div className="text-sm text-gray-500 space-y-1">
                                        <p className="truncate" title={category.seoTitle || ''}>SEO: {category.seoTitle || '-'}</p>
                                    </div>
                                </div>
                            </Card>
                        ))}
                        {categories.length === 0 && (
                            <div className="col-span-full text-center py-12 text-gray-500">
                                No categories found.
                            </div>
                        )}
                    </div>
                )}
            </div>

            {/* Create/Edit Modal Form */}
            {(showCreateModal || showEditModal) && (
                <div className="modal-overlay" onClick={() => { setShowCreateModal(false); setShowEditModal(false); }}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <h2 className="modal-title">{showCreateModal ? 'Add Category' : 'Edit Category'}</h2>
                            <button onClick={() => { setShowCreateModal(false); setShowEditModal(false); }} className="modal-close">
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                            </button>
                        </div>
                        <form onSubmit={showCreateModal ? handleCreate : handleUpdate}>
                            <div className="modal-body space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Name *</label>
                                    <input
                                        type="text"
                                        required
                                        className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    />
                                </div>

                                {/* Media Picker Integration */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Media</label>
                                    <div className="flex items-center gap-4 p-4 border rounded-lg bg-gray-50">
                                        {selectedMedia ? (
                                            <div className="relative group w-20 h-20 bg-white rounded-lg border overflow-hidden shadow-sm flex-shrink-0">
                                                <img
                                                    src={selectedMedia.path}
                                                    alt={selectedMedia.name}
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>
                                        ) : formData.mediaId ? (
                                            <div className="w-20 h-20 bg-white rounded-lg border flex items-center justify-center text-xs text-gray-500 flex-shrink-0">
                                                ID: {formData.mediaId}
                                            </div>
                                        ) : (
                                            <div className="w-20 h-20 bg-gray-200 rounded-lg border flex items-center justify-center text-gray-400 flex-shrink-0">
                                                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                                </svg>
                                            </div>
                                        )}

                                        <div className="flex-1">
                                            <Button type="button" variant="outline" onClick={() => setShowMediaPicker(true)}>
                                                {formData.mediaId ? 'Change Image' : 'Select Image'}
                                            </Button>
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">SEO Title</label>
                                    <input
                                        type="text"
                                        className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                                        value={formData.seoTitle}
                                        onChange={(e) => setFormData({ ...formData, seoTitle: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">SEO Description</label>
                                    <textarea
                                        className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                                        rows={3}
                                        value={formData.seoDescription}
                                        onChange={(e) => setFormData({ ...formData, seoDescription: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Meta Keywords</label>
                                    <input
                                        type="text"
                                        className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                                        value={formData.metaKeywords}
                                        onChange={(e) => setFormData({ ...formData, metaKeywords: e.target.value })}
                                        placeholder="Comma separated keywords"
                                    />
                                </div>
                            </div>
                            <div className="modal-footer">
                                <Button type="button" variant="outline" onClick={() => { setShowCreateModal(false); setShowEditModal(false); }}>Cancel</Button>
                                <Button type="submit" variant="primary" disabled={submitting}>
                                    {submitting ? 'Saving...' : 'Save'}
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Delete Modal */}
            {showDeleteModal && selectedCategory && (
                <div className="modal-overlay" onClick={() => setShowDeleteModal(false)}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <h2 className="modal-title">Delete Category</h2>
                            <button onClick={() => setShowDeleteModal(false)} className="modal-close">
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                            </button>
                        </div>
                        <div className="modal-body">
                            <p>Are you sure you want to delete <strong>{selectedCategory.name}</strong>?</p>
                        </div>
                        <div className="modal-footer">
                            <Button type="button" variant="outline" onClick={() => setShowDeleteModal(false)}>Cancel</Button>
                            <Button
                                type="button"
                                className="bg-red-600 text-white hover:bg-red-700 disabled:opacity-50 px-4 py-2 rounded-lg"
                                onClick={handleDelete}
                                disabled={submitting}
                            >
                                {submitting ? 'Deleting...' : 'Delete'}
                            </Button>
                        </div>
                    </div>
                </div>
            )}

            {/* Media Picker Modal */}
            {showMediaPicker && (
                <MediaPicker
                    onSelect={handleMediaSelect}
                    onClose={() => setShowMediaPicker(false)}
                />
            )}

            <style>{`
                .modal-overlay {
                    position: fixed; inset: 0; background: rgba(0,0,0,0.5); backdrop-filter: blur(4px);
                    display: flex; align-items: center; justify-content: center; z-index: 1000;
                    animation: fadeIn 0.2s ease-out;
                }
                .modal-content {
                    background: white; border-radius: 16px; width: 90%; max-width: 500px;
                    max-height: 90vh; overflow-y: auto;
                    box-shadow: 0 20px 25px -5px rgba(0,0,0,0.1);
                    animation: slideUp 0.3s ease-out;
                }
                .modal-header {
                    display: flex; justify-content: space-between; align-items: center;
                    padding: 24px; border-bottom: 1px solid #e5e7eb;
                }
                .modal-title { font-size: 1.25rem; font-weight: 700; color: #111827; }
                .modal-close { background: none; border: none; cursor: pointer; color: #6b7280; }
                .modal-body { padding: 24px; }
                .modal-footer {
                    display: flex; justify-content: flex-end; gap: 12px; padding: 16px 24px;
                    border-top: 1px solid #e5e7eb;
                }
                @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
                @keyframes slideUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
            `}</style>
        </div>
    );
};
