export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
      <div data-admin>
    <div className="min-h-screen bg-dark text-white">{children}</div>
  </div>
    );
}
