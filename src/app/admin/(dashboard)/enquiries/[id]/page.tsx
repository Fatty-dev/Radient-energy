import Link from 'next/link';
import { notFound } from 'next/navigation';
import { createAdminClient } from '@/lib/supabase/admin';
import { EnquiryStatusForm } from './EnquiryStatusForm';

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

async function getEnquiry(id: string) {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from('enquiries')
    .select('*')
    .eq('id', id)
    .single();

  if (error || !data) return null;
  return data;
}

export default async function EnquiryDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const enquiry = await getEnquiry(id);

  if (!enquiry) {
    notFound();
  }

  const typeLabels: Record<string, string> = {
    investment: 'Investment and funding',
    technology: 'Technology partnership',
    delivery: 'Engineering and delivery',
    project: 'Project opportunity',
    'public-sector': 'Government and public sector',
    strategic: 'Distribution and strategic partnership',
  };

  return (
    <div>
      <div className="mb-6">
        <Link href="/admin/enquiries" className="text-sm text-slate-500 hover:text-navy">
          &larr; Back to Enquiries
        </Link>
        <h1 className="mt-2 text-2xl font-bold text-navy">Enquiry from {enquiry.name}</h1>
        <p className="mt-1 text-slate-600">Received {formatDate(enquiry.created_at)}</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          {/* Message */}
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="font-semibold text-navy">Message</h2>
            <p className="mt-3 whitespace-pre-wrap text-slate-600">{enquiry.message}</p>
          </div>
        </div>

        <div className="space-y-6">
          {/* Status */}
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="font-semibold text-navy">Status</h2>
            <EnquiryStatusForm enquiryId={enquiry.id} currentStatus={enquiry.status} />
          </div>

          {/* Contact Details */}
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="font-semibold text-navy">Contact Details</h2>
            <dl className="mt-3 space-y-2 text-sm">
              <div>
                <dt className="text-slate-500">Name</dt>
                <dd className="font-medium text-navy">{enquiry.name}</dd>
              </div>
              <div>
                <dt className="text-slate-500">Organisation</dt>
                <dd className="font-medium text-navy">{enquiry.organisation}</dd>
              </div>
              <div>
                <dt className="text-slate-500">Email</dt>
                <dd>
                  <a href={`mailto:${enquiry.email}`} className="font-medium text-leaf hover:underline">
                    {enquiry.email}
                  </a>
                </dd>
              </div>
              {enquiry.country && (
                <div>
                  <dt className="text-slate-500">Country</dt>
                  <dd className="font-medium text-navy">{enquiry.country}</dd>
                </div>
              )}
            </dl>
          </div>

          {/* Enquiry Type */}
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="font-semibold text-navy">Enquiry Type</h2>
            <p className="mt-2 text-sm text-slate-600">{typeLabels[enquiry.type] || enquiry.type}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
