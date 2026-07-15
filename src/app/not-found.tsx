import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center px-4">
      <h1 className="text-5xl font-bold text-indigo-600">404</h1>
      <p className="mt-4 text-lg text-gray-600">This page could not be found.</p>
      <Link href="/phases" className="mt-6 rounded-lg bg-indigo-600 px-5 py-2.5 text-white font-medium hover:bg-indigo-700">
        Back to Roadmap
      </Link>
    </div>
  )
}
