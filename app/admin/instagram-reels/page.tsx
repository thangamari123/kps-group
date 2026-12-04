'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { instagramReelsCms } from '@/lib/cms-firestore';
import { cmsApi } from '@/lib/cms-api';
import type { InstagramReelItem } from '@/lib/cms-types';
import {
  INITIAL_INSTAGRAM_REELS,
  parseInstagramReelUrl,
  validateReelCustomThumbnailFile,
} from '@/lib/instagram-reels';
import { useAuth } from '@/lib/AuthContext';
import { useToast } from '@/components/admin/Toast';
import DeleteConfirmModal from '@/components/admin/DeleteConfirmModal';
import InstagramReelEmbed from '@/components/reels/InstagramReelEmbed';
import ReelPlayerModal from '@/components/reels/ReelPlayerModal';
import InstagramIcon from '@/components/reels/InstagramIcon';
import {
  Film,
  Plus,
  Search,
  ChevronRight,
  Trash2,
  Edit,
  ArrowUp,
  ArrowDown,
  Upload,
  X,
  RefreshCw,
  ExternalLink,
  Calendar,
  AlertCircle,
  CheckCircle2,
  Eye,
  DownloadCloud,
  Play,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const IMAGE_ACCEPT = 'image/webp,.webp';

interface ReelFormState {
  instagramUrl: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  thumbnailKey: string;
  displayOrder: string;
  isActive: boolean;
}

type FormErrors = Partial<Record<keyof ReelFormState, string>>;

const emptyForm = (nextOrder = 1): ReelFormState => ({
  instagramUrl: '',
  title: '',
  description: '',
  thumbnailUrl: '',
  thumbnailKey: '',
  displayOrder: String(nextOrder),
  isActive: true,
});

function deliveryPath(result: { key: string; url: string }): string {
  try {
    return new URL(result.url).pathname;
  } catch {
    return `/api/media/${result.key}`;
  }
}

function formatCreatedDate(value: any): string {
  if (!value) return '—';
  try {
    let d: Date | null = null;
    if (typeof value?.toDate === 'function') {
      d = value.toDate();
    } else if (typeof value?.seconds === 'number') {
      d = new Date(value.seconds * 1000);
    } else if (typeof value === 'string' || typeof value === 'number') {
      d = new Date(value);
    }
    if (!d || Number.isNaN(d.getTime())) return '—';
    return d.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return '—';
  }
}

function ToggleSwitch({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={onChange}
      className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ffc107] ${
        checked ? 'bg-[#006B4F]' : 'bg-slate-300'
      }`}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform duration-200 ${
          checked ? 'translate-x-6' : 'translate-x-1'
        }`}
      />
    </button>
  );
}

export default function AdminInstagramReelsPage() {
  const { user, loading: authLoading } = useAuth();
  const { success: toastSuccess, error: toastError, info: toastInfo } = useToast();

  const [items, setItems] = useState<InstagramReelItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive'>('all');
  const [seeding, setSeeding] = useState(false);

  // Add / Edit modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<InstagramReelItem | null>(null);
  const [formData, setFormData] = useState<ReelFormState>(emptyForm());
  const [errors, setErrors] = useState<FormErrors>({});
  const [saving, setSaving] = useState(false);

  // Thumbnail upload (R2 via Worker)
  const [uploading, setUploading] = useState(false);
  const [uploadPercent, setUploadPercent] = useState(0);
  const [uploadStatusText, setUploadStatusText] = useState('');
  const cancelUploadRef = useRef<{ abort?: () => void }>({});
  const pendingKeyRef = useRef<string | null>(null);

  // In-site Reel Preview Modal
  const [previewReel, setPreviewReel] = useState<InstagramReelItem | null>(null);

  // Delete confirmation modal
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<InstagramReelItem | null>(null);
  const [deleting, setDeleting] = useState(false);

  const initialAutoSeedTriedRef = useRef(false);

  const loadReelsFromFirestore = useCallback(async () => {
    let data = await instagramReelsCms.getAll();

    // First visit: automatically seed the 5 initial Reels once if explicitly unmanaged
    if (!initialAutoSeedTriedRef.current && data.length === 0) {
      initialAutoSeedTriedRef.current = true;
      const managedStatus = await instagramReelsCms.isManagedInAdmin();
      if (managedStatus === 'error') {
        throw new Error(
          'Unable to verify Instagram Reels initialization state in Firestore. Check Firestore rules and connection.'
        );
      }
      if (managedStatus === 'unmanaged') {
        const seededCount = await instagramReelsCms.seedInitialReelsIfAbsent({
          onlyIfUnmanaged: true,
        });
        if (seededCount > 0) {
          data = await instagramReelsCms.getAll();
          toastSuccess(`Seeded ${seededCount} initial Instagram Reels.`);
        }
      }
    }

    return data;
  }, [toastSuccess]);

  const fetchReels = useCallback(async () => {
    setLoading(true);
    setLoadError(null);
    try {
      const data = await loadReelsFromFirestore();
      setItems(data);
    } catch (err: any) {
      const msg = err?.message || 'Failed to load Instagram Reels.';
      setLoadError(msg);
      toastError(msg);
    } finally {
      setLoading(false);
    }
  }, [loadReelsFromFirestore, toastError]);

  useEffect(() => {
    if (authLoading) return;
    let mounted = true;

    (async () => {
      if (!user) {
        if (mounted) setLoading(false);
        return;
      }
      try {
        const data = await loadReelsFromFirestore();
        if (mounted) {
          setItems(data);
          setLoadError(null);
        }
      } catch (err: any) {
        const msg = err?.message || 'Failed to load Instagram Reels.';
        if (mounted) {
          setLoadError(msg);
          toastError(msg);
        }
      } finally {
        if (mounted) setLoading(false);
      }
    })();

    return () => {
      mounted = false;
    };
  }, [authLoading, user, loadReelsFromFirestore, toastError]);

  const missingInitialSeeds = useMemo(() => {
    const existingCodes = new Set(items.map((i) => i.shortcode));
    return INITIAL_INSTAGRAM_REELS.filter((seed) => !existingCodes.has(seed.shortcode));
  }, [items]);

  const activeCount = useMemo(() => items.filter((i) => i.isActive).length, [items]);
  const inactiveCount = useMemo(() => items.filter((i) => !i.isActive).length, [items]);

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((item) => {
      const matchesSearch =
        !q ||
        (item.title || '').toLowerCase().includes(q) ||
        (item.description || '').toLowerCase().includes(q) ||
        item.instagramUrl.toLowerCase().includes(q) ||
        item.shortcode.toLowerCase().includes(q);
      const matchesStatus =
        statusFilter === 'all' ||
        (statusFilter === 'active' && item.isActive) ||
        (statusFilter === 'inactive' && !item.isActive);
      return matchesSearch && matchesStatus;
    });
  }, [items, search, statusFilter]);

  const canReorder = !search.trim() && statusFilter === 'all';

  // Live parsed info for URL input inside modal
  const liveParsedUrl = useMemo(
    () => parseInstagramReelUrl(formData.instagramUrl),
    [formData.instagramUrl]
  );

  const liveDuplicateShortcode = useMemo(() => {
    if (!liveParsedUrl.valid || !liveParsedUrl.shortcode) return false;
    return items.some(
      (i) => i.shortcode === liveParsedUrl.shortcode && i.id !== editingItem?.id
    );
  }, [liveParsedUrl, items, editingItem?.id]);

  // ---------------------------------------------------------------- initial seed
  const handleSeedMissingInitial = async () => {
    setSeeding(true);
    try {
      const created = await instagramReelsCms.seedInitialReelsIfAbsent({
        onlyIfUnmanaged: false,
      });
      if (created > 0) {
        toastSuccess(`Added ${created} initial Instagram Reel${created === 1 ? '' : 's'}.`);
      } else {
        toastInfo('All 5 initial Instagram Reels are already present.');
      }
      await fetchReels();
    } catch (err: any) {
      toastError(err?.message || 'Failed to seed initial Reels.');
    } finally {
      setSeeding(false);
    }
  };

  // ---------------------------------------------------------------- modal helpers
  const discardPendingUpload = () => {
    const key = pendingKeyRef.current;
    pendingKeyRef.current = null;
    if (key) {
      cmsApi.deleteMedia(key).catch((err) => {
        console.warn(`Failed to clean up pending R2 upload "${key}":`, err);
      });
    }
  };

  const closeModal = () => {
    if (uploading) {
      cancelUploadRef.current.abort?.();
    }
    discardPendingUpload();
    setModalOpen(false);
  };

  const handleOpenCreate = () => {
    pendingKeyRef.current = null;
    const nextOrder =
      items.reduce((max, i) => Math.max(max, Number(i.displayOrder) || 0), 0) + 1;
    setEditingItem(null);
    setFormData(emptyForm(nextOrder));
    setErrors({});
    setUploadPercent(0);
    setUploadStatusText('');
    setModalOpen(true);
  };

  const handleOpenEdit = (item: InstagramReelItem) => {
    pendingKeyRef.current = null;
    setEditingItem(item);
    setFormData({
      instagramUrl: item.instagramUrl || '',
      title: item.title || '',
      description: item.description || '',
      thumbnailUrl: item.thumbnailUrl || '',
      thumbnailKey: item.thumbnailKey || '',
      displayOrder: String(item.displayOrder ?? 1),
      isActive: item.isActive !== false,
    });
    setErrors({});
    setUploadPercent(0);
    setUploadStatusText('');
    setModalOpen(true);
  };

  const setField = <K extends keyof ReelFormState>(field: K, value: ReelFormState[K]) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleThumbnailUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const inputEl = e.target;
    const file = inputEl.files?.[0];
    if (!file) return;

    const validationError = await validateReelCustomThumbnailFile(file);
    if (validationError) {
      setErrors((prev) => ({ ...prev, thumbnailUrl: validationError }));
      toastError(validationError);
      inputEl.value = '';
      return;
    }

    setUploading(true);
    setUploadPercent(0);
    setUploadStatusText(`Uploading ${file.name}...`);
    setErrors((prev) => ({ ...prev, thumbnailUrl: undefined }));

    try {
      const result = await cmsApi.uploadMedia(
        file,
        'reels/images',
        (percent) => {
          setUploadPercent(percent);
          setUploadStatusText(`Uploading ${file.name} (${percent}%)...`);
        },
        cancelUploadRef.current
      );

      discardPendingUpload();
      pendingKeyRef.current = result.key;

      setFormData((prev) => ({
        ...prev,
        thumbnailUrl: deliveryPath(result),
        thumbnailKey: result.key,
      }));
      setUploadStatusText('Custom thumbnail uploaded.');
      toastSuccess('Custom thumbnail uploaded.');
    } catch (err: any) {
      toastError(err?.message || 'Thumbnail upload failed.');
      setUploadStatusText('');
    } finally {
      setUploading(false);
      inputEl.value = '';
    }
  };

  const handleRemoveThumbnail = () => {
    if (pendingKeyRef.current && pendingKeyRef.current === formData.thumbnailKey) {
      discardPendingUpload();
    }
    setFormData((prev) => ({
      ...prev,
      thumbnailUrl: '',
      thumbnailKey: '',
    }));
    setErrors((prev) => ({ ...prev, thumbnailUrl: undefined }));
    setUploadStatusText('');
  };

  const releaseMediaKey = async (key: string | undefined, excludeReelId?: string) => {
    if (!key) return;
    const stillUsed = await instagramReelsCms.isThumbnailKeyReferenced(key, excludeReelId);
    if (!stillUsed) {
      await cmsApi.deleteMedia(key).catch(() => {});
    }
  };

  const validateForm = (): FormErrors => {
    const next: FormErrors = {};
    const parsed = parseInstagramReelUrl(formData.instagramUrl);
    if (!parsed.valid || !parsed.shortcode) {
      next.instagramUrl = parsed.error || 'Please enter a valid Instagram Reel URL.';
    } else if (
      items.some((i) => i.shortcode === parsed.shortcode && i.id !== editingItem?.id)
    ) {
      next.instagramUrl = `Duplicate Reel: shortcode "${parsed.shortcode}" is already added.`;
    }

    const orderNum = Number(formData.displayOrder);
    if (!formData.displayOrder.trim() || !Number.isFinite(orderNum) || orderNum < 1) {
      next.displayOrder = 'Display order must be a positive number (1 or greater).';
    }

    return next;
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (uploading || saving) return;

    const foundErrors = validateForm();
    setErrors(foundErrors);
    if (Object.keys(foundErrors).length > 0) {
      toastError(Object.values(foundErrors)[0] as string);
      return;
    }

    const parsed = parseInstagramReelUrl(formData.instagramUrl);
    if (!parsed.valid || !parsed.canonicalUrl || !parsed.shortcode) return;

    setSaving(true);
    try {
      const payload = {
        instagramUrl: parsed.canonicalUrl,
        shortcode: parsed.shortcode,
        title: formData.title.trim(),
        description: formData.description.trim(),
        thumbnailUrl: formData.thumbnailUrl.trim(),
        thumbnailKey: formData.thumbnailKey.trim(),
        isActive: formData.isActive,
        displayOrder: Number(formData.displayOrder) || 1,
      };

      const previousKey = editingItem?.thumbnailKey;

      if (editingItem) {
        await instagramReelsCms.update(editingItem.id, payload);
      } else {
        await instagramReelsCms.create(payload);
      }

      pendingKeyRef.current = null;
      await instagramReelsCms.markManagedInAdmin().catch((err) => {
        console.warn('Could not persist Instagram Reels managed marker:', err);
      });

      if (previousKey && previousKey !== formData.thumbnailKey) {
        await releaseMediaKey(previousKey, editingItem?.id);
      }

      toastSuccess(editingItem ? 'Instagram Reel updated.' : 'Instagram Reel added.');
      setModalOpen(false);
      await fetchReels();
    } catch (err: any) {
      toastError(err?.message || 'Failed to save Instagram Reel.');
    } finally {
      setSaving(false);
    }
  };

  // ---------------------------------------------------------------- list actions
  const handleToggleStatus = async (item: InstagramReelItem) => {
    const nextActive = !item.isActive;
    try {
      await instagramReelsCms.update(item.id, { isActive: nextActive });
      await instagramReelsCms.markManagedInAdmin().catch((err) => {
        console.warn('Could not persist Instagram Reels managed marker:', err);
      });
      setItems((prev) =>
        prev.map((i) => (i.id === item.id ? { ...i, isActive: nextActive } : i))
      );
      toastSuccess(
        nextActive
          ? 'Reel activated and visible on homepage.'
          : 'Reel deactivated and hidden from public pages.'
      );
    } catch (err: any) {
      toastError(err?.message || 'Failed to update Reel status.');
    }
  };

  const handleMoveOrder = async (index: number, direction: 'up' | 'down') => {
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (!canReorder || targetIndex < 0 || targetIndex >= items.length) return;

    const next = [...items];
    [next[index], next[targetIndex]] = [next[targetIndex], next[index]];
    const updates = next.map((item, idx) => ({ id: item.id, displayOrder: idx + 1 }));

    setItems(next.map((item, idx) => ({ ...item, displayOrder: idx + 1 })));
    try {
      await instagramReelsCms.reorder(updates);
      toastSuccess('Display order updated.');
    } catch (err: any) {
      toastError(err?.message || 'Failed to update display order.');
      fetchReels();
    }
  };

  const handleConfirmDelete = async () => {
    if (!itemToDelete) return;
    setDeleting(true);
    try {
      await instagramReelsCms.delete(itemToDelete.id);
      await instagramReelsCms.markManagedInAdmin().catch((err) => {
        console.warn('Could not persist Instagram Reels managed marker:', err);
      });
      if (itemToDelete.thumbnailKey) {
        await releaseMediaKey(itemToDelete.thumbnailKey, itemToDelete.id);
      }

      setItems((prev) => prev.filter((i) => i.id !== itemToDelete.id));
      setDeleteModalOpen(false);
      setItemToDelete(null);
      toastSuccess('Instagram Reel deleted.');
    } catch (err: any) {
      toastError(err?.message || 'Failed to delete Instagram Reel.');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E2E9E5] pb-5">
        <div>
          <div className="flex items-center space-x-2 text-xs font-semibold text-[#66736E] mb-1">
            <Link href="/admin" className="hover:text-[#006B4F]">
              Dashboard
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span>Content Management</span>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#006B4F] font-bold">Instagram Reels</span>
          </div>
          <h1 className="text-2xl font-bold text-[#17211E] tracking-tight">
            Instagram Reels Management
          </h1>
          <p className="text-xs text-[#66736E] mt-0.5">
            Add public Instagram Reel URLs, manage display order, optional custom covers, and playback visibility on &ldquo;Logistics in Motion&rdquo;.
          </p>
        </div>

        <div className="flex items-center flex-wrap gap-2.5">
          <Link
            href="/#logistics-in-motion"
            target="_blank"
            className="flex items-center space-x-1.5 px-3 py-2 bg-white border border-[#E2E9E5] rounded-xl text-xs font-semibold text-[#17211E] hover:bg-[#F7F9F8] transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5 text-[#006B4F]" />
            <span>View Public Section</span>
          </Link>

          <button
            type="button"
            onClick={fetchReels}
            className="p-2.5 rounded-xl bg-white border border-[#E2E9E5] text-[#17211E] hover:bg-[#F7F9F8] transition-colors cursor-pointer shadow-2xs"
            title="Refresh Reels list"
            aria-label="Refresh Reels list"
          >
            <RefreshCw className={`w-4 h-4 text-[#006B4F] ${loading ? 'animate-spin' : ''}`} />
          </button>

          <button
            type="button"
            onClick={handleOpenCreate}
            className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-[#006B4F] hover:bg-[#ffc107] hover:text-[#073B2C] text-white text-xs font-bold shadow-sm shadow-[#006B4F]/20 transition-all duration-200 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Reel</span>
          </button>
        </div>
      </div>

      {/* KPI Summary Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white border border-[#E2E9E5] rounded-2xl p-4 flex items-center justify-between shadow-2xs">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#66736E] block">
              Total Reels
            </span>
            <span className="text-2xl font-extrabold text-[#17211E] mt-1 block">
              {items.length}
            </span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-[#EAF5F1] text-[#006B4F] flex items-center justify-center">
            <Film className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white border border-[#E2E9E5] rounded-2xl p-4 flex items-center justify-between shadow-2xs">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#66736E] block">
              Active on Website
            </span>
            <span className="text-2xl font-extrabold text-[#006B4F] mt-1 block">
              {activeCount}
            </span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#006B4F] flex items-center justify-center border border-[#006B4F]/20">
            <CheckCircle2 className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white border border-[#E2E9E5] rounded-2xl p-4 flex items-center justify-between shadow-2xs">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#66736E] block">
              Inactive / Hidden
            </span>
            <span className="text-2xl font-extrabold text-amber-600 mt-1 block">
              {inactiveCount}
            </span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center border border-amber-200">
            <AlertCircle className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Missing Initial Reels Seed Banner (idempotent, never duplicates) */}
      {!loading && !loadError && missingInitialSeeds.length > 0 && (
        <div className="bg-[#EAF5F1] border border-[#006B4F]/25 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-white border border-[#006B4F]/20 text-[#006B4F] flex items-center justify-center shrink-0">
              <DownloadCloud className="w-4.5 h-4.5" />
            </div>
            <div>
              <h2 className="text-xs sm:text-sm font-bold text-[#17211E]">
                {missingInitialSeeds.length} initial KPS Instagram Reel{missingInitialSeeds.length === 1 ? '' : 's'} not yet in collection
              </h2>
              <p className="text-[11px] text-[#4b5563] mt-0.5">
                Restore missing initial Reels cleanly without creating duplicates:{' '}
                {missingInitialSeeds.map((s) => s.shortcode).join(', ')}.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleSeedMissingInitial}
            disabled={seeding}
            className="shrink-0 flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-[#006B4F] hover:bg-[#005A43] text-white text-xs font-bold disabled:opacity-60 cursor-pointer transition-colors"
          >
            {seeding ? (
              <>
                <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Adding...</span>
              </>
            ) : (
              <>
                <DownloadCloud className="w-4 h-4" />
                <span>Add {missingInitialSeeds.length} Missing Reel{missingInitialSeeds.length === 1 ? '' : 's'}</span>
              </>
            )}
          </button>
        </div>
      )}

      {/* Search & Status Filters */}
      <div className="bg-white border border-[#E2E9E5] rounded-2xl p-4 flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between shadow-2xs">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#66736E]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search Instagram Reels"
            placeholder="Search by title, shortcode, URL or description..."
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#E2E9E5] rounded-xl text-xs text-[#17211E] placeholder-[#66736E]/60 focus:outline-none focus:border-[#006B4F] focus:ring-1 focus:ring-[#006B4F]/20"
          />
        </div>

        <div className="flex items-center space-x-2">
          <select
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(e.target.value as 'all' | 'active' | 'inactive')
            }
            aria-label="Filter Reels by status"
            className="bg-white border border-[#E2E9E5] text-xs font-medium text-[#17211E] rounded-xl px-3 py-2.5 focus:outline-none focus:border-[#006B4F] cursor-pointer"
          >
            <option value="all">All Statuses</option>
            <option value="active">Active Only</option>
            <option value="inactive">Inactive Only</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white border border-[#E2E9E5] rounded-2xl shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F7F9F8] border-b border-[#E2E9E5] text-[10px] font-bold uppercase tracking-wider text-[#66736E]">
                <th className="py-3.5 px-4 w-24">Order</th>
                <th className="py-3.5 px-4 w-28">Preview</th>
                <th className="py-3.5 px-4">Reel Title</th>
                <th className="py-3.5 px-4">Instagram URL</th>
                <th className="py-3.5 px-4 w-32">Status</th>
                <th className="py-3.5 px-4 w-32">Created</th>
                <th className="py-3.5 px-5 text-right w-36">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E9E5] text-xs">
              {loading ? (
                <tr>
                  <td colSpan={7} className="py-16 text-center text-[#66736E]">
                    <div className="w-8 h-8 border-3 border-[#006B4F] border-t-transparent rounded-full animate-spin mx-auto mb-3" />
                    <span className="font-semibold">Loading Instagram Reels...</span>
                  </td>
                </tr>
              ) : loadError ? (
                <tr>
                  <td colSpan={7} className="py-16 text-center px-4">
                    <AlertCircle className="w-8 h-8 text-[#DC2626] mx-auto mb-2" />
                    <p className="text-sm font-bold text-[#17211E]">Unable to load Reels</p>
                    <p className="text-xs text-[#66736E] mt-1 max-w-md mx-auto">
                      {loadError}
                    </p>
                  </td>
                </tr>
              ) : filteredItems.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-16 text-center text-[#66736E]">
                    <Film className="w-9 h-9 text-[#66736E]/50 mx-auto mb-2" />
                    <p className="font-bold text-sm text-[#17211E]">No Instagram Reels found</p>
                    <p className="text-xs mt-1">
                      Click &ldquo;Add Reel&rdquo; to publish a Reel URL to Logistics in Motion.
                    </p>
                  </td>
                </tr>
              ) : (
                filteredItems.map((item, idx) => (
                  <tr
                    key={item.id}
                    className="hover:bg-[#F7F9F8]/70 transition-colors"
                  >
                    {/* Order & Move Controls */}
                    <td className="px-4 py-3.5">
                      <div className="flex items-center space-x-1.5">
                        <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-[#EAF5F1] text-[#006B4F] font-bold text-xs border border-[#006B4F]/20">
                          {item.displayOrder}
                        </span>
                        <div className="flex flex-col space-y-0.5">
                          <button
                            type="button"
                            onClick={() => handleMoveOrder(idx, 'up')}
                            disabled={!canReorder || idx === 0}
                            title={
                              canReorder
                                ? 'Move Up'
                                : 'Clear search and status filters to reorder'
                            }
                            aria-label={`Move ${item.shortcode} up`}
                            className="p-0.5 rounded text-[#66736E] hover:text-[#006B4F] hover:bg-[#EAF5F1] disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                          >
                            <ArrowUp className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleMoveOrder(idx, 'down')}
                            disabled={!canReorder || idx === filteredItems.length - 1}
                            title={
                              canReorder
                                ? 'Move Down'
                                : 'Clear search and status filters to reorder'
                            }
                            aria-label={`Move ${item.shortcode} down`}
                            className="p-0.5 rounded text-[#66736E] hover:text-[#006B4F] hover:bg-[#EAF5F1] disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                          >
                            <ArrowDown className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </td>

                    {/* Thumbnail / Preview */}
                    <td className="px-4 py-3.5">
                      <button
                        type="button"
                        onClick={() => setPreviewReel(item)}
                        className="group relative w-14 h-20 rounded-xl overflow-hidden border border-[#E2E9E5] bg-gradient-to-br from-[#072419] to-[#0b2e59] flex items-center justify-center cursor-pointer shadow-2xs"
                        title="Preview official Instagram embed player"
                      >
                        {item.thumbnailUrl ? (
                          <img
                            src={cmsApi.resolveMediaUrl(item.thumbnailUrl)}
                            alt={item.title || `Reel ${item.shortcode}`}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                          />
                        ) : (
                          <InstagramIcon className="w-5 h-5 text-white/80" />
                        )}
                        <span className="absolute inset-0 bg-black/35 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <Play className="w-4 h-4 text-[#ffc107] fill-current" />
                        </span>
                      </button>
                    </td>

                    {/* Reel Title & Description */}
                    <td className="px-4 py-3.5">
                      <button
                        type="button"
                        onClick={() => handleOpenEdit(item)}
                        className="font-bold text-[#17211E] text-sm hover:text-[#006B4F] text-left block max-w-xs cursor-pointer"
                      >
                        {item.title?.trim() || (
                          <span className="text-[#66736E] font-semibold">
                            Untitled Reel ({item.shortcode})
                          </span>
                        )}
                      </button>
                      {item.description ? (
                        <p className="text-[11px] text-[#66736E] mt-0.5 line-clamp-1 max-w-xs">
                          {item.description}
                        </p>
                      ) : (
                        <span className="inline-block text-[10px] text-[#66736E] mt-0.5">
                          {item.thumbnailUrl ? 'Custom R2 cover' : 'Official embed preview'}
                        </span>
                      )}
                    </td>

                    {/* Instagram URL & Shortcode */}
                    <td className="px-4 py-3.5">
                      <div className="space-y-1 max-w-xs">
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-100 text-[#0b2e59] font-mono text-[10px] font-bold border border-slate-200">
                          {item.shortcode}
                        </span>
                        <a
                          href={item.instagramUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1 text-[11px] text-[#006B4F] hover:underline truncate"
                        >
                          <span className="truncate">{item.instagramUrl}</span>
                          <ExternalLink className="w-3 h-3 shrink-0" />
                        </a>
                      </div>
                    </td>

                    {/* Active / Inactive Toggle */}
                    <td className="px-4 py-3.5">
                      <button
                        type="button"
                        onClick={() => handleToggleStatus(item)}
                        className={`inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-colors cursor-pointer ${
                          item.isActive
                            ? 'bg-[#EAF5F1] text-[#006B4F] border-[#006B4F]/30 hover:bg-[#d4ede5]'
                            : 'bg-amber-50 text-[#D97706] border-amber-200 hover:bg-amber-100'
                        }`}
                        title="Click to activate or deactivate Reel"
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            item.isActive ? 'bg-[#006B4F]' : 'bg-[#D97706]'
                          }`}
                        />
                        <span>{item.isActive ? 'Active' : 'Inactive'}</span>
                      </button>
                    </td>

                    {/* Created Date */}
                    <td className="px-4 py-3.5 text-[#66736E]">
                      <div className="flex items-center space-x-1 text-[11px]">
                        <Calendar className="w-3 h-3 shrink-0" />
                        <span>{formatCreatedDate(item.createdAt)}</span>
                      </div>
                    </td>

                    {/* Actions */}
                    <td className="px-5 py-3.5 text-right">
                      <div className="flex items-center justify-end space-x-1">
                        <button
                          type="button"
                          onClick={() => setPreviewReel(item)}
                          className="p-1.5 rounded-lg text-[#66736E] hover:text-[#006B4F] hover:bg-[#EAF5F1] transition-colors cursor-pointer"
                          title="Preview Reel Player"
                          aria-label={`Preview ${item.shortcode}`}
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleOpenEdit(item)}
                          className="p-1.5 rounded-lg text-[#66736E] hover:text-[#006B4F] hover:bg-[#EAF5F1] transition-colors cursor-pointer"
                          title="Edit Reel"
                          aria-label={`Edit ${item.shortcode}`}
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setItemToDelete(item);
                            setDeleteModalOpen(true);
                          }}
                          className="p-1.5 rounded-lg text-[#66736E] hover:text-[#DC2626] hover:bg-red-50 transition-colors cursor-pointer"
                          title="Delete Reel"
                          aria-label={`Delete ${item.shortcode}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Reel Modal */}
      <AnimatePresence>
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#17211E]/55 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              role="dialog"
              aria-modal="true"
              aria-label={editingItem ? 'Edit Instagram Reel' : 'Add Instagram Reel'}
              className="bg-white border border-[#E2E9E5] rounded-2xl shadow-2xl max-w-4xl w-full overflow-hidden flex flex-col max-h-[92vh]"
            >
              {/* Modal Header */}
              <div className="p-5 sm:p-6 border-b border-[#E2E9E5] flex items-center justify-between shrink-0">
                <div>
                  <span className="text-[10px] font-bold text-[#006B4F] uppercase tracking-wider block">
                    Instagram Reels CMS
                  </span>
                  <h2 className="text-lg font-bold text-[#17211E]">
                    {editingItem ? 'Edit Instagram Reel' : 'Add New Instagram Reel'}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={closeModal}
                  aria-label="Close Reel modal"
                  className="text-[#66736E] hover:text-[#17211E] p-1.5 rounded-lg hover:bg-[#F7F9F8] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Form Body */}
              <form
                onSubmit={handleSave}
                noValidate
                className="p-5 sm:p-6 overflow-y-auto flex-1 text-xs"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  {/* Left Column: Fields */}
                  <div className="lg:col-span-7 space-y-4">
                    {/* Instagram Reel URL */}
                    <div>
                      <label
                        htmlFor="reel-url"
                        className="block text-xs font-bold text-[#17211E] uppercase tracking-wider mb-1.5"
                      >
                        Instagram Reel URL <span className="text-[#006B4F]">*</span>
                      </label>
                      <input
                        id="reel-url"
                        type="url"
                        value={formData.instagramUrl}
                        onChange={(e) => setField('instagramUrl', e.target.value)}
                        placeholder="https://www.instagram.com/reel/DaaUidCBPpn/"
                        className={`w-full px-3.5 py-2.5 bg-white border rounded-xl text-xs text-[#17211E] focus:outline-none focus:border-[#006B4F] ${
                          errors.instagramUrl || liveDuplicateShortcode
                            ? 'border-[#DC2626]/70'
                            : 'border-[#E2E9E5]'
                        }`}
                      />

                      {/* Live Extraction / Validation Feedback */}
                      {formData.instagramUrl.trim() && (
                        <div className="mt-2">
                          {liveParsedUrl.valid ? (
                            liveDuplicateShortcode ? (
                              <p className="text-[11px] font-semibold text-[#DC2626]">
                                Duplicate shortcode &ldquo;{liveParsedUrl.shortcode}&rdquo;: this Reel already exists.
                              </p>
                            ) : (
                              <div className="p-2.5 rounded-xl bg-[#EAF5F1] border border-[#006B4F]/20 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                                <span className="font-semibold text-[#006B4F]">
                                  Valid Reel • Canonical:{' '}
                                  <span className="font-mono">{liveParsedUrl.canonicalUrl}</span>
                                </span>
                                <span className="px-2 py-0.5 rounded bg-white border border-[#006B4F]/25 font-mono font-bold text-[#006B4F]">
                                  {liveParsedUrl.shortcode}
                                </span>
                              </div>
                            )
                          ) : (
                            <p className="text-[11px] font-medium text-[#DC2626]">
                              {liveParsedUrl.error}
                            </p>
                          )}
                        </div>
                      )}
                      {errors.instagramUrl && !formData.instagramUrl.trim() && (
                        <p className="mt-1 text-[11px] font-medium text-[#DC2626]">
                          {errors.instagramUrl}
                        </p>
                      )}
                    </div>

                    {/* Title (Optional) */}
                    <div>
                      <label
                        htmlFor="reel-title"
                        className="block text-xs font-bold text-[#17211E] uppercase tracking-wider mb-1.5"
                      >
                        Reel Title <span className="text-[#66736E] font-normal">(Optional)</span>
                      </label>
                      <input
                        id="reel-title"
                        type="text"
                        value={formData.title}
                        onChange={(e) => setField('title', e.target.value)}
                        placeholder="e.g. Heavy ODC Project Cargo Movement — Chennai Port"
                        className="w-full px-3.5 py-2.5 bg-white border border-[#E2E9E5] rounded-xl text-xs text-[#17211E] focus:outline-none focus:border-[#006B4F]"
                      />
                    </div>

                    {/* Description (Optional) */}
                    <div>
                      <label
                        htmlFor="reel-description"
                        className="block text-xs font-bold text-[#17211E] uppercase tracking-wider mb-1.5"
                      >
                        Description <span className="text-[#66736E] font-normal">(Optional)</span>
                      </label>
                      <textarea
                        id="reel-description"
                        rows={3}
                        value={formData.description}
                        onChange={(e) => setField('description', e.target.value)}
                        placeholder="Brief context displayed on the Reel card and playback modal..."
                        className="w-full px-3.5 py-2.5 bg-white border border-[#E2E9E5] rounded-xl text-xs text-[#17211E] focus:outline-none focus:border-[#006B4F]"
                      />
                    </div>

                    {/* Custom Thumbnail Upload via Existing R2 Pipeline */}
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <label className="block text-xs font-bold text-[#17211E] uppercase tracking-wider">
                          Custom Thumbnail{' '}
                          <span className="text-[#66736E] font-normal">(Optional, WEBP only)</span>
                        </label>
                        {formData.thumbnailUrl && (
                          <button
                            type="button"
                            onClick={handleRemoveThumbnail}
                            className="text-[11px] font-semibold text-[#DC2626] hover:underline cursor-pointer"
                          >
                            Remove Cover (Use Official Embed Preview)
                          </button>
                        )}
                      </div>

                      <div
                        className={`p-3.5 border-2 border-dashed rounded-2xl bg-[#F7F9F8] transition-colors ${
                          errors.thumbnailUrl
                            ? 'border-[#DC2626]/70'
                            : 'border-[#E2E9E5] hover:border-[#006B4F]'
                        }`}
                      >
                        {formData.thumbnailUrl ? (
                          <div className="flex items-center gap-3.5">
                            <img
                              src={cmsApi.resolveMediaUrl(formData.thumbnailUrl)}
                              alt="Custom Reel thumbnail preview"
                              className="w-16 h-24 rounded-xl object-cover border border-[#E2E9E5] bg-white shrink-0"
                            />
                            <div className="min-w-0 flex-1 space-y-1.5">
                              <p className="font-semibold text-[#17211E] text-xs">
                                Custom cover ready
                              </p>
                              <p className="text-[10px] text-[#66736E] font-mono truncate">
                                {formData.thumbnailKey || formData.thumbnailUrl}
                              </p>
                              <label className="inline-block text-[11px] font-bold text-[#006B4F] hover:underline cursor-pointer">
                                Replace Image (.webp)
                                <input
                                  type="file"
                                  accept={IMAGE_ACCEPT}
                                  onChange={handleThumbnailUpload}
                                  disabled={uploading}
                                  className="hidden"
                                />
                              </label>
                            </div>
                          </div>
                        ) : (
                          <div className="text-center py-3">
                            <Upload className="w-6 h-6 text-[#006B4F] mx-auto mb-1.5 opacity-80" />
                            <p className="font-semibold text-[#17211E] text-xs">
                              Upload optional custom vertical cover (WEBP only)
                            </p>
                            <p className="text-[10px] text-[#66736E] mt-0.5">
                              Only .webp images are accepted. Leave empty for official embed preview.
                            </p>
                            <label className="mt-2.5 inline-block px-3.5 py-1.5 bg-[#006B4F] hover:bg-[#005A43] text-white font-bold rounded-xl cursor-pointer text-[11px] transition-colors">
                              Choose WEBP Image
                              <input
                                type="file"
                                accept={IMAGE_ACCEPT}
                                onChange={handleThumbnailUpload}
                                disabled={uploading}
                                className="hidden"
                              />
                            </label>
                          </div>
                        )}

                        {uploading && (
                          <div className="space-y-1 pt-2.5" role="status">
                            <div className="flex items-center justify-between text-[11px] font-bold text-[#006B4F]">
                              <span>{uploadStatusText}</span>
                              <span>{uploadPercent}%</span>
                            </div>
                            <div className="w-full bg-slate-200 rounded-full h-1.5 overflow-hidden">
                              <div
                                className="bg-[#006B4F] h-1.5 rounded-full transition-all duration-150"
                                style={{ width: `${uploadPercent}%` }}
                              />
                            </div>
                          </div>
                        )}
                      </div>
                      {errors.thumbnailUrl && (
                        <p className="mt-1.5 text-[11px] font-medium text-[#DC2626]" role="alert">
                          {errors.thumbnailUrl}
                        </p>
                      )}
                    </div>

                    {/* Display Order & Active Toggle */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                      <div>
                        <label
                          htmlFor="reel-order"
                          className="block text-xs font-bold text-[#17211E] uppercase tracking-wider mb-1.5"
                        >
                          Display Order <span className="text-[#006B4F]">*</span>
                        </label>
                        <input
                          id="reel-order"
                          type="number"
                          min={1}
                          value={formData.displayOrder}
                          onChange={(e) => setField('displayOrder', e.target.value)}
                          className={`w-full px-3.5 py-2.5 bg-white border rounded-xl text-xs text-[#17211E] focus:outline-none focus:border-[#006B4F] ${
                            errors.displayOrder ? 'border-[#DC2626]/60' : 'border-[#E2E9E5]'
                          }`}
                        />
                        {errors.displayOrder && (
                          <p className="mt-1 text-[11px] font-medium text-[#DC2626]">
                            {errors.displayOrder}
                          </p>
                        )}
                      </div>

                      <div className="flex items-center justify-between px-4 py-2.5 rounded-xl border border-[#E2E9E5] bg-[#F7F9F8]">
                        <div>
                          <span className="block text-xs font-bold text-[#17211E]">
                            Active on Website
                          </span>
                          <span className="text-[10px] text-[#66736E]">
                            {formData.isActive ? 'Visible in Logistics in Motion' : 'Hidden from public'}
                          </span>
                        </div>
                        <ToggleSwitch
                          checked={formData.isActive}
                          onChange={() => setField('isActive', !formData.isActive)}
                          label="Toggle Reel Active Status"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Live Official Embedded Reel Preview */}
                  <div className="lg:col-span-5 flex flex-col">
                    <span className="block text-xs font-bold text-[#17211E] uppercase tracking-wider mb-1.5">
                      Official Instagram Embed Preview
                    </span>
                    <div className="flex-1 rounded-2xl border border-[#E2E9E5] bg-[#F7F9F8] p-3 flex items-center justify-center min-h-[340px]">
                      {liveParsedUrl.valid && liveParsedUrl.canonicalUrl ? (
                        <div className="w-full max-w-[340px]">
                          <InstagramReelEmbed
                            key={liveParsedUrl.canonicalUrl}
                            url={liveParsedUrl.canonicalUrl}
                            title={formData.title || `Instagram Reel ${liveParsedUrl.shortcode}`}
                            mode="player"
                            lazy={false}
                          />
                        </div>
                      ) : (
                        <div className="text-center p-6 max-w-xs">
                          <InstagramIcon className="w-8 h-8 text-[#66736E]/60 mx-auto mb-2.5" />
                          <p className="text-xs font-bold text-[#17211E]">
                            Paste a valid Reel URL
                          </p>
                          <p className="text-[11px] text-[#66736E] mt-1">
                            Instagram&apos;s official embedded Reel preview will load here once a valid Reel link is entered.
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Footer Actions */}
                <div className="mt-6 pt-4 border-t border-[#E2E9E5] flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={closeModal}
                    disabled={saving}
                    className="px-4 py-2.5 rounded-xl border border-[#E2E9E5] bg-white text-xs font-semibold text-[#17211E] hover:bg-[#F7F9F8] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={saving || uploading || liveDuplicateShortcode}
                    className="px-5 py-2.5 rounded-xl bg-[#006B4F] hover:bg-[#005A43] text-white text-xs font-bold shadow-sm disabled:opacity-50 cursor-pointer flex items-center gap-2"
                  >
                    {saving ? (
                      <>
                        <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>Saving...</span>
                      </>
                    ) : (
                      <span>{editingItem ? 'Save Changes' : 'Save Reel'}</span>
                    )}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* In-Site Reel Player Modal for Admin Preview */}
      <ReelPlayerModal
        reel={previewReel}
        reels={items}
        onClose={() => setPreviewReel(null)}
        onSelectReel={(nextReel) => setPreviewReel(nextReel)}
      />

      {/* Delete Confirmation Dialog */}
      <DeleteConfirmModal
        isOpen={deleteModalOpen}
        title="Delete Instagram Reel?"
        message={
          itemToDelete ? (
            <>
              Are you sure you want to permanently delete{' '}
              <strong className="text-[#17211E]">
                {itemToDelete.title?.trim() || itemToDelete.shortcode}
              </strong>
              ? It will be removed from the public Logistics in Motion showcase.
            </>
          ) : (
            ''
          )
        }
        confirmLabel="Delete Reel"
        loading={deleting}
        onClose={() => {
          if (!deleting) {
            setDeleteModalOpen(false);
            setItemToDelete(null);
          }
        }}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
