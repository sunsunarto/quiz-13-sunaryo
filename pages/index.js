import Link from 'next/link';

export default function Home() {
  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial, sans-serif' }}>
      <h1>Welcome to Next.js ISR Demo</h1>
      <p>
        Navigate to the <Link href="/students-isr">Students ISR Page</Link> to see
        Incremental Static Regeneration in action.
      </p>
    </div>
  );
}
