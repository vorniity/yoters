'use client';

import React, { useState } from 'react';
import { Plus, Search, UtensilsCrossed, X, Save, AlertCircle } from 'lucide-react';
import { CategoryTable, FoodCategoryItem } from './CategoryTable';
import { ImageUploader } from './ImageUploader';
import { EmptyState } from './EmptyState';
import { LoadingSkeleton } from './LoadingSkeleton';
import { api } from '@/lib/api';

interface CategoryManagerProps {
  categories: FoodCategoryItem[];
  isLoading: boolean;
  onRefresh: () => void;
  isEditorOpen: boolean;
  setIsEditorOpen: (open: boolean) => void;
}

export function CategoryManager({
  categories,
  isLoading,
  onRefresh,
  isEditorOpen,
  setIsEditorOpen,
}: CategoryManagerProps) {
  const [search, setSearch] = useState('');
  const [editingCategory, setEditingCategory] = useState<FoodCategoryItem | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    imageUrl: '',
    iconUrl: '',
    isActive: true,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const filteredCategories = categories.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.slug.toLowerCase().includes(search.toLowerCase()),
  );

  const handleOpenCreate = () => {
    setEditingCategory(null);
    setFormData({
      name: '',
      slug: '',
      imageUrl: '',
      iconUrl: '',
      isActive: true,
    });
    setError(null);
    setIsEditorOpen(true);
  };

  const handleOpenEdit = (cat: FoodCategoryItem) => {
    setEditingCategory(cat);
    setFormData({
      name: cat.name,
      slug: cat.slug,
      imageUrl: cat.imageUrl || '',
      iconUrl: cat.iconUrl || '',
      isActive: cat.isActive,
    });
    setError(null);
    setIsEditorOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      setError('Category name is required');
      return;
    }

    try {
      setIsSubmitting(true);
      setError(null);
      if (editingCategory) {
        await api.patch(`/v1/cms/categories/${editingCategory.id}`, formData);
      } else {
        await api.post('/v1/cms/categories', formData);
      }
      setIsEditorOpen(false);
      onRefresh();
    } catch (err: any) {
      setError(err?.response?.data?.message || err.message || 'Failed to save category');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this category?')) return;
    try {
      await api.delete(`/v1/cms/categories/${id}`);
      onRefresh();
    } catch (err: any) {
      alert(err?.response?.data?.message || 'Failed to delete category');
    }
  };

  const handleToggleStatus = async (id: string) => {
    try {
      await api.patch(`/v1/cms/categories/${id}/status`);
      onRefresh();
    } catch (err: any) {
      alert(err?.response?.data?.message || 'Failed to toggle status');
    }
  };

  const handleMove = async (currentIndex: number, targetIndex: number) => {
    const updated = [...categories];
    const [moved] = updated.splice(currentIndex, 1);
    updated.splice(targetIndex, 0, moved);

    const reordered = updated.map((item, idx) => ({
      id: item.id,
      displayOrder: idx,
    }));

    try {
      await api.post('/v1/cms/categories/reorder', { items: reordered });
      onRefresh();
    } catch (err: any) {
      alert(err?.response?.data?.message || 'Failed to reorder categories');
    }
  };

  return (
    <div className="space-y-4">
      {/* Search and Action Bar */}
      <div className="bg-white rounded-xl border border-slate-200/80 p-4 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search categories (e.g. Biryani, Pizza, North Indian)..."
            className="w-full text-xs pl-9 pr-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-[#FF294B] bg-white text-slate-800"
          />
        </div>

        <button
          type="button"
          onClick={handleOpenCreate}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#FF294B] hover:bg-[#e02441] text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Food Category</span>
        </button>
      </div>

      {/* Table or Empty State */}
      {isLoading ? (
        <LoadingSkeleton rows={5} type="table" />
      ) : filteredCategories.length > 0 ? (
        <CategoryTable
          categories={filteredCategories}
          onEdit={handleOpenEdit}
          onDelete={handleDelete}
          onToggleStatus={handleToggleStatus}
          onMoveUp={(i) => handleMove(i, i - 1)}
          onMoveDown={(i) => handleMove(i, i + 1)}
        />
      ) : (
        <EmptyState
          icon={UtensilsCrossed}
          title="No food categories found"
          description="Food categories power customer discovery on the Yoters homepage (e.g. Biryani, Pizza, Burgers, Chinese, Desserts). Add categories to categorize menu items and dining highlights."
          actionLabel="Add Category"
          onAction={handleOpenCreate}
        />
      )}

      {/* Add / Edit Category Modal */}
      {isEditorOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-lg w-full overflow-hidden my-8">
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  {editingCategory ? 'Edit Food Category' : 'Create Food Category'}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Set category name, slug, imagery, and homepage discovery icon
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsEditorOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              {error && (
                <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">
                  Category Name <span className="text-[#FF294B]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => {
                    const name = e.target.value;
                    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
                    setFormData({ ...formData, name, slug: editingCategory ? formData.slug : slug });
                  }}
                  placeholder="e.g. Biryani, Pizza, Burgers"
                  className="w-full text-xs px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-[#FF294B]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">URL Slug</label>
                <input
                  type="text"
                  value={formData.slug}
                  onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                  placeholder="e.g. biryani, north-indian"
                  className="w-full text-xs px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-[#FF294B] font-mono text-[11px]"
                />
              </div>

              <ImageUploader
                label="Category Image / Icon"
                value={formData.imageUrl}
                onChange={(url) => setFormData({ ...formData, imageUrl: url })}
                presetCategory="category"
              />

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="cat-active"
                  checked={formData.isActive}
                  onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                  className="w-4 h-4 text-[#FF294B] rounded border-slate-300 focus:ring-[#FF294B]"
                />
                <label htmlFor="cat-active" className="text-xs font-semibold text-slate-700 cursor-pointer">
                  Category active and visible on customer homepage
                </label>
              </div>

              <div className="pt-4 border-t border-slate-200 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsEditorOpen(false)}
                  disabled={isSubmitting}
                  className="px-4 py-2 rounded-lg border border-slate-200 bg-white text-slate-700 text-xs font-semibold hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#FF294B] hover:bg-[#e02441] text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer disabled:opacity-50"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>{isSubmitting ? 'Saving...' : editingCategory ? 'Update Category' : 'Create Category'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
