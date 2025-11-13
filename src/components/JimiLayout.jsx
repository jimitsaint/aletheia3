export default function JimiLayout({ children, title }) {
  return (
    <div className="min-h-screen bg-black text-zinc-100 flex">
      {/* Vänsterkolumn med Jimi-symbol */}
      <aside className="w-24 md:w-40 border-r border-zinc-800 sticky top-0 h-screen flex items-start justify-center pt-10">
        <img
          src="/images/jimi-symbol.png"
          alt="Jimi T Saint"
          className="w-12 h-12 md:w-16 md:h-16 object-contain"
        />
      </aside>

      {/* Högersidan */}
      <main className="flex-1 px-4 md:px-10 py-10">
        {title && <h1 className="text-3xl font-bold mb-8">{title}</h1>}
        {children}
      </main>
    </div>
  );
}
