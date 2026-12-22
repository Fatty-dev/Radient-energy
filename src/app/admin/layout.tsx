export default function AdminRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // This is just a pass-through layout
  // Authentication is handled in (dashboard)/layout.tsx
  return <>{children}</>;
}
