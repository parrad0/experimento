export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-blue-50 to-white dark:from-gray-900 dark:to-gray-800">
      <main className="flex flex-col items-center justify-center gap-8 p-8">
        <h1 className="text-6xl font-bold text-blue-600 dark:text-blue-400">
          Hello World!
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300">
          Welcome to my Next.js + TypeScript app
        </p>
        <div className="mt-4 rounded-lg bg-white p-6 shadow-lg dark:bg-gray-700">
          <p className="text-gray-700 dark:text-gray-200">
            Built with Next.js, TypeScript, and Tailwind CSS
          </p>
        </div>
      </main>
    </div>
  );
}
