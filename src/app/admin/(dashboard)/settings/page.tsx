import { createAdminClient } from '@/lib/supabase/admin';
import { SettingsForm } from './SettingsForm';

async function getSettings() {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from('site_settings')
    .select('*')
    .eq('id', 1)
    .single();

  if (error) {
    console.error('Error fetching settings:', error);
    return null;
  }

  return data;
}

export default async function SettingsPage() {
  const settings = await getSettings();

  return (
    <div>
      <div>
        <h1 className="text-2xl font-bold text-navy">Site Settings</h1>
        <p className="mt-1 text-slate-600">Manage your website configuration</p>
      </div>

      <div className="mt-6">
        {settings ? (
          <SettingsForm settings={settings} />
        ) : (
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <p className="text-slate-600">
              No settings found. Please run the migration script first to populate the settings.
            </p>
            <pre className="mt-4 rounded-lg bg-slate-100 p-4 text-sm">
              npx tsx scripts/migrate-to-database.ts
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}
