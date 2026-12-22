import Link from 'next/link';
import { ProjectForm } from '@/components/admin/ProjectForm';

export default function NewProjectPage() {
  return (
    <div>
      <div className="mb-6">
        <Link href="/admin/projects" className="text-sm text-slate-500 hover:text-navy">
          &larr; Back to Projects
        </Link>
        <h1 className="mt-2 text-2xl font-bold text-navy">Add New Project</h1>
        <p className="mt-1 text-slate-600">Create a new ChargeRezQ or Radiant Parks project</p>
      </div>

      <ProjectForm />
    </div>
  );
}
