import Link from 'next/link';
import { createAdminClient } from '@/lib/supabase/admin';

function StatusBadge({ status }: { status: string }) {
  const colors: Record<string, string> = {
    project: 'bg-blue-100 text-blue-800',
    platform: 'bg-green-100 text-green-800',
    concept: 'bg-amber-100 text-amber-800',
  };

  return (
    <span className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${colors[status] || 'bg-gray-100 text-gray-800'}`}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}

function FamilyBadge({ family }: { family: string }) {
  const colors: Record<string, string> = {
    chargerezq: 'bg-leaf/10 text-leaf',
    parks: 'bg-navy/10 text-navy',
  };

  const labels: Record<string, string> = {
    chargerezq: 'ChargeRezQ',
    parks: 'Radiant Parks',
  };

  return (
    <span className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${colors[family] || 'bg-gray-100 text-gray-800'}`}>
      {labels[family] || family}
    </span>
  );
}

async function getProjects() {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .order('family', { ascending: true })
    .order('name', { ascending: true });

  if (error) {
    console.error('Error fetching projects:', error);
    return [];
  }

  return data || [];
}

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-navy">Projects</h1>
          <p className="mt-1 text-slate-600">Manage ChargeRezQ and Radiant Parks projects</p>
        </div>
        <Link
          href="/admin/projects/new"
          className="rounded-lg bg-leaf px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-leaf/90"
        >
          Add Project
        </Link>
      </div>

      <div className="mt-6 overflow-hidden rounded-xl border border-slate-200 bg-white">
        <table className="min-w-full divide-y divide-slate-200">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500">Project</th>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500">Family</th>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500">Featured</th>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500">Active</th>
              <th className="px-6 py-3 text-right text-xs font-medium uppercase tracking-wider text-slate-500">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {projects.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-6 py-8 text-center text-sm text-slate-500">
                  No projects yet. Run the migration script or add a new project.
                </td>
              </tr>
            ) : (
              projects.map((project) => (
                <tr key={project.id} className="hover:bg-slate-50">
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-medium text-navy">{project.name}</p>
                      <p className="text-sm text-slate-500">/{project.slug}</p>
                    </div>
                  </td>
                  <td className="whitespace-nowrap px-6 py-4">
                    <FamilyBadge family={project.family} />
                  </td>
                  <td className="whitespace-nowrap px-6 py-4">
                    <StatusBadge status={project.status} />
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm">
                    {project.featured ? (
                      <span className="text-leaf">Yes</span>
                    ) : (
                      <span className="text-slate-400">No</span>
                    )}
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm">
                    {project.is_active ? (
                      <span className="text-green-600">Active</span>
                    ) : (
                      <span className="text-slate-400">Hidden</span>
                    )}
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-right text-sm">
                    <Link
                      href={`/admin/projects/${project.slug}`}
                      className="font-medium text-leaf hover:underline"
                    >
                      Edit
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
