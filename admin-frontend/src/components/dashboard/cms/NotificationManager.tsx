'use client';

import React, { useState } from 'react';
import {
  Plus,
  Bell,
  Calendar,
  Users,
  Send,
  Trash2,
  Clock,
  CheckCircle2,
  AlertCircle,
  Save,
  X,
  Info,
} from 'lucide-react';
import { EmptyState } from './EmptyState';
import { LoadingSkeleton } from './LoadingSkeleton';
import { api } from '@/lib/api';

export interface NotificationItem {
  id: string;
  title: string;
  description: string;
  targetAudience: string;
  scheduleDate?: string | null;
  expiryDate?: string | null;
  status: 'DRAFT' | 'SCHEDULED' | 'PUBLISHED' | 'EXPIRED';
  sentCount: number;
  createdAt: string;
}

interface NotificationManagerProps {
  notifications: NotificationItem[];
  isLoading: boolean;
  onRefresh: () => void;
  isEditorOpen: boolean;
  setIsEditorOpen: (open: boolean) => void;
}

export function NotificationManager({
  notifications,
  isLoading,
  onRefresh,
  isEditorOpen,
  setIsEditorOpen,
}: NotificationManagerProps) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    targetAudience: 'ALL',
    scheduleDate: '',
    expiryDate: '',
    status: 'DRAFT',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleOpenCreate = () => {
    setFormData({
      title: '',
      description: '',
      targetAudience: 'ALL',
      scheduleDate: '',
      expiryDate: '',
      status: 'DRAFT',
    });
    setError(null);
    setIsEditorOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim()) {
      setError('Announcement title is required');
      return;
    }
    if (!formData.description.trim()) {
      setError('Announcement description is required');
      return;
    }

    try {
      setIsSubmitting(true);
      setError(null);
      await api.post('/v1/cms/notifications', formData);
      setIsEditorOpen(false);
      onRefresh();
    } catch (err: any) {
      setError(err?.response?.data?.message || err.message || 'Failed to create notification');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this notification?')) return;
    try {
      await api.delete(`/v1/cms/notifications/${id}`);
      onRefresh();
    } catch (err: any) {
      alert(err?.response?.data?.message || 'Failed to delete notification');
    }
  };

  const handlePublish = async (id: string) => {
    try {
      await api.post(`/v1/cms/notifications/${id}/publish`);
      onRefresh();
    } catch (err: any) {
      alert(err?.response?.data?.message || 'Failed to publish announcement');
    }
  };

  const statusColors: Record<string, string> = {
    PUBLISHED: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    SCHEDULED: 'bg-blue-50 text-blue-700 border-blue-200',
    DRAFT: 'bg-slate-100 text-slate-700 border-slate-200',
    EXPIRED: 'bg-amber-50 text-amber-700 border-amber-200',
  };

  return (
    <div className="space-y-4">
      {/* Informational Callout regarding push delivery integration */}
      <div className="bg-blue-50/70 border border-blue-200/80 rounded-xl p-4 flex items-start gap-3">
        <Info className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
        <div className="text-xs text-blue-900 leading-relaxed">
          <p className="font-bold">Push Notification & In-App Announcement Architecture</p>
          <p className="text-blue-700 mt-0.5">
            Announcements configured here will be served to future customer web and mobile clients via CMS sync. Push notification dispatch will become active once an FCM / APNs delivery service provider is configured.
          </p>
        </div>
      </div>

      {/* Action Bar */}
      <div className="bg-white rounded-xl border border-slate-200/80 p-4 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-sm font-bold text-slate-900">Platform Announcements & Notifications</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Schedule broadcast messages, discount alerts, and holiday greeting banners
          </p>
        </div>

        <button
          type="button"
          onClick={handleOpenCreate}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#FF294B] hover:bg-[#e02441] text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer self-start sm:self-auto shrink-0"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>New Announcement</span>
        </button>
      </div>

      {/* Notifications Table or Empty State */}
      {isLoading ? (
        <LoadingSkeleton rows={4} type="table" />
      ) : notifications.length > 0 ? (
        <div className="bg-white rounded-xl border border-slate-200/80 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/60 text-slate-500 font-bold uppercase tracking-wider">
                  <th className="py-3 px-4">Title & Message</th>
                  <th className="py-3 px-4">Target Audience</th>
                  <th className="py-3 px-4">Schedule</th>
                  <th className="py-3 px-4 text-center">Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {notifications.map((notif) => (
                  <tr key={notif.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-3 px-4">
                      <div className="font-bold text-slate-900">{notif.title}</div>
                      <div className="text-[11px] text-slate-500 mt-0.5 max-w-md">
                        {notif.description}
                      </div>
                    </td>

                    <td className="py-3 px-4">
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-700 bg-slate-100 px-2 py-0.5 rounded">
                        <Users className="w-3 h-3 text-slate-400" />
                        <span>{notif.targetAudience}</span>
                      </span>
                    </td>

                    <td className="py-3 px-4 text-slate-500 text-[11px]">
                      {notif.scheduleDate ? (
                        <div className="flex items-center gap-1">
                          <Clock className="w-3 h-3 text-slate-400" />
                          <span>{new Date(notif.scheduleDate).toLocaleDateString()}</span>
                        </div>
                      ) : (
                        <span className="text-slate-400">Immediate</span>
                      )}
                    </td>

                    <td className="py-3 px-4 text-center">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                          statusColors[notif.status] || 'bg-slate-100'
                        }`}
                      >
                        {notif.status}
                      </span>
                    </td>

                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        {notif.status !== 'PUBLISHED' && (
                          <button
                            type="button"
                            onClick={() => handlePublish(notif.id)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-[11px] font-semibold border border-emerald-200 transition-colors cursor-pointer"
                          >
                            <Send className="w-3 h-3" />
                            <span>Publish</span>
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => handleDelete(notif.id)}
                          className="p-1 rounded-md hover:bg-rose-50 text-slate-400 hover:text-rose-600 transition-colors cursor-pointer"
                          title="Delete"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <EmptyState
          icon={Bell}
          title="No announcements or notifications recorded"
          description="Create customer announcements, festival offers, and dining alerts. The CMS prepares content for real-time delivery across future customer web and mobile platforms."
          actionLabel="Create Announcement"
          onAction={handleOpenCreate}
        />
      )}

      {/* Creation Modal */}
      {isEditorOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-lg w-full overflow-hidden my-8">
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-900">New Announcement</h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Prepare platform broadcast message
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
                  Notification Title <span className="text-[#FF294B]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g. Weekend Special: 20% Off on Biryanis"
                  className="w-full text-xs px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-[#FF294B]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">
                  Message Description <span className="text-[#FF294B]">*</span>
                </label>
                <textarea
                  rows={3}
                  required
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Detailed notification content shown in app notification center..."
                  className="w-full text-xs px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-[#FF294B]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">Target Audience</label>
                  <select
                    value={formData.targetAudience}
                    onChange={(e) => setFormData({ ...formData, targetAudience: e.target.value })}
                    className="w-full text-xs px-3 py-2 rounded-lg border border-slate-200 bg-white cursor-pointer"
                  >
                    <option value="ALL">All Diners & Customers</option>
                    <option value="NEW_USERS">New Registrations</option>
                    <option value="VIP_DINERS">Frequent Diners</option>
                    <option value="PARTNERS">Restaurant Partners</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">Status</label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    className="w-full text-xs px-3 py-2 rounded-lg border border-slate-200 bg-white cursor-pointer"
                  >
                    <option value="DRAFT">Draft</option>
                    <option value="SCHEDULED">Scheduled</option>
                    <option value="PUBLISHED">Publish Immediately</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">Schedule Date (Optional)</label>
                  <input
                    type="datetime-local"
                    value={formData.scheduleDate}
                    onChange={(e) => setFormData({ ...formData, scheduleDate: e.target.value })}
                    className="w-full text-xs px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-[#FF294B]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">Expiry Date (Optional)</label>
                  <input
                    type="datetime-local"
                    value={formData.expiryDate}
                    onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
                    className="w-full text-xs px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-[#FF294B]"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsEditorOpen(false)}
                  disabled={isSubmitting}
                  className="px-4 py-2 rounded-lg border border-slate-200 text-slate-700 text-xs font-semibold hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#FF294B] hover:bg-[#e02441] text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer disabled:opacity-50"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>{isSubmitting ? 'Saving...' : 'Save Announcement'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
