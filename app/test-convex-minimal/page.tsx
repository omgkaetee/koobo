import { ConvexDemo } from "@/components/convex-demo";

export default function TestConvexPage() {
  return (
    <html>
      <body>
        <div style={{ padding: '20px' }}>
          <h1>Convex Integration Test</h1>
          <p>This page tests the Convex backend connection.</p>
          <ConvexDemo />
        </div>
      </body>
    </html>
  );
}