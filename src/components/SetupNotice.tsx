export function SetupNotice({ message }: { message: string }) {
  return <div role="alert" className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900"><b>Database setup needed.</b> {message}. Run <code>supabase/schema.sql</code> in the Supabase SQL Editor to create the tables.</div>;
}
