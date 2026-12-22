'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

const statuses = [
  { value: 'new', label: 'New' },
  { value: 'read', label: 'Read' },
  { value: 'replied', label: 'Replied' },
  { value: 'archived', label: 'Archived' },
];

export function EnquiryStatusForm({
  enquiryId,
  currentStatus,
}: {
  enquiryId: string;
  currentStatus: string;
}) {
  const router = useRouter();
  const [status, setStatus] = useState(currentStatus);
  const [isUpdating, setIsUpdating] = useState(false);

  const handleUpdate = async () => {
    if (status === currentStatus) return;

    setIsUpdating(true);
    try {
      const response = await fetch(`/api/admin/enquiries/${enquiryId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });

      if (response.ok) {
        router.refresh();
      }
    } catch (error) {
      console.error('Failed to update status:', error);
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <div className="mt-3 space-y-3">
      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-navy focus:border-leaf focus:outline-none focus:ring-1 focus:ring-leaf"
      >
        {statuses.map((s) => (
          <option key={s.value} value={s.value}>
            {s.label}
          </option>
        ))}
      </select>
      <button
        onClick={handleUpdate}
        disabled={isUpdating || status === currentStatus}
        className="w-full rounded-lg bg-leaf px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-leaf/90 disabled:opacity-50"
      >
        {isUpdating ? 'Updating...' : 'Update Status'}
      </button>
    </div>
  );
}
