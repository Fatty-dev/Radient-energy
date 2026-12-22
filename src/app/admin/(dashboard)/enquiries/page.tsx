import Link from 'next/link';
import { createAdminClient } from '@/lib/supabase/admin';

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

function StatusBadge({ status }: { status: string }) {
  const colors: Record<string, string> = {
    new: 'bg-blue-100 text-blue-800',
    read: 'bg-slate-100 text-slate-800',
    replied: 'bg-green-100 text-green-800',
    archived: 'bg-slate-100 text-slate-500',
  };

  return (
    <span className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${colors[status] || 'bg-gray-100 text-gray-800'}`}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}

function TypeBadge({ type }: { type: string }) {
  const labels: Record<string, string> = {
    investment: 'Investment',
    technology: 'Technology',
    delivery: 'Engineering',
    project: 'Project',
    'public-sector': 'Public Sector',
    strategic: 'Strategic',
  };

  return (
    <span className="text-xs text-slate-500">{labels[type] || type}</span>
  );
}

async function getEnquiries() {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from('enquiries')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching enquiries:', error);
    return [];
  }

  return data || [];
}

export default async function EnquiriesPage() {
  const enquiries = await getEnquiries();

  return (
    <div>
      <div>
        <h1 className="text-2xl font-bold text-navy">Enquiries</h1>
        <p className="mt-1 text-slate-600">View and manage contact form submissions</p>
      </div>

      <div className="mt-6 overflow-hidden rounded-xl border border-slate-200 bg-white">
        <table className="min-w-full divide-y divide-slate-200">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500">From</th>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500">Type</th>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500">Message</th>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500">Date</th>
              <th className="px-6 py-3 text-right text-xs font-medium uppercase tracking-wider text-slate-500">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {enquiries.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-6 py-8 text-center text-sm text-slate-500">
                  No enquiries yet
                </td>
              </tr>
            ) : (
              enquiries.map((enquiry) => (
                <tr key={enquiry.id} className="hover:bg-slate-50">
                  <td className="px-6 py-4">
                    <p className="font-medium text-navy">{enquiry.name}</p>
                    <p className="text-sm text-slate-500">{enquiry.organisation}</p>
                  </td>
                  <td className="whitespace-nowrap px-6 py-4">
                    <TypeBadge type={enquiry.type} />
                  </td>
                  <td className="max-w-xs px-6 py-4 text-sm text-slate-600">
                    <p className="truncate">{enquiry.message}</p>
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm">
                    <StatusBadge status={enquiry.status} />
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-600">
                    {formatDate(enquiry.created_at)}
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-right text-sm">
                    <Link
                      href={`/admin/enquiries/${enquiry.id}`}
                      className="font-medium text-leaf hover:underline"
                    >
                      View
                    </Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
