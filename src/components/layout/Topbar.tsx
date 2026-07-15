export default function Topbar({ title }: { title: string }) {
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-gray-200 bg-white px-4 md:px-8">
      <h1 className="text-lg font-semibold text-gray-900 pl-10 md:pl-0">{title}</h1>
      <div className="flex items-center gap-3">
        <div className="h-9 w-9 rounded-full bg-indigo-100 flex items-center justify-center text-sm font-semibold text-indigo-700">PT</div>
      </div>
    </header>
  )
}
