import { useRouter } from 'next/router';

export default function Home() {
  const router = useRouter();

  return (
    <div style={{ padding: '20px' }}>
      <h1>Welcome to the Student Management App</h1>
      <p>
        <button onClick={() => router.push('/students')} style={{ padding: '10px 20px', fontSize: '16px' }}>
          Go to Students
        </button>
      </p>
    </div>
  );
}
