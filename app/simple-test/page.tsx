export default function SimpleTestPage() {
  return (
    <div className="container mx-auto p-8">
      <h1 className="text-2xl font-bold mb-4">Simple Test Page</h1>
      <p>If you can see this page, the basic setup is working.</p>
      <div className="mt-4 p-4 bg-gray-100 rounded">
        <h2 className="font-semibold">Environment Check:</h2>
        <ul className="list-disc list-inside mt-2">
          <li>Next.js: ✅ Running</li>
          <li>TypeScript: ✅ Compiled</li>
          <li>Tailwind CSS: ✅ Styled</li>
        </ul>
      </div>
    </div>
  );
}