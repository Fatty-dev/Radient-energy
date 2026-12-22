import Link from 'next/link';
import { notFound } from 'next/navigation';
import { createAdminClient } from '@/lib/supabase/admin';
import { ProjectForm } from '@/components/admin/ProjectForm';

async function getProject(slug: string) {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .eq('slug', slug)
    .single();

  if (error || !data) {
    return null;
  }

  return data;
}

export default async function EditProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProject(slug);

  if (!project) {
    notFound();
  }

  return (
    <div>
      <div className="mb-6">
        <Link href="/admin/projects" className="text-sm text-slate-500 hover:text-navy">
          &larr; Back to Projects
        </Link>
        <h1 className="mt-2 text-2xl font-bold text-navy">Edit Project</h1>
        <p className="mt-1 text-slate-600">{project.name}</p>
      </div>

      <ProjectForm project={project} isEdit />
    </div>
  );
}
