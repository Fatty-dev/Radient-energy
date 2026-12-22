import { createAdminClient } from '@/lib/supabase/admin';
import { MediaLibrary } from './MediaLibrary';

async function getMedia() {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from('media')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching media:', error);
    return [];
  }

  return data || [];
}

export default async function MediaPage() {
  const media = await getMedia();

  return (
    <div>
      <div>
        <h1 className="text-2xl font-bold text-navy">Media Library</h1>
        <p className="mt-1 text-slate-600">Upload and manage images for your website</p>
      </div>

      <div className="mt-6">
        <MediaLibrary initialMedia={media} />
      </div>
    </div>
  );
}
