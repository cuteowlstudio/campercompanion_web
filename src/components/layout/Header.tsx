export function Header() {
  return (
    <header className="border-b border-border bg-background px-6 py-4">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <h1 className="text-xl font-bold text-primary">CamperCompanion</h1>
        <nav className="flex gap-4">
          <a href="/" className="text-foreground hover:text-primary">
            Home
          </a>
        </nav>
      </div>
    </header>
  );
}
