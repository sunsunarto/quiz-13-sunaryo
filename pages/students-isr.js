export async function getStaticProps() {
  const students = [
    { id: 1, name: 'Alice', major: 'Computer Science' },
    { id: 2, name: 'Bob', major: 'Mathematics' },
    { id: 3, name: 'Charlie', major: 'Physics' },
  ];

  const lastUpdatedAt = new Date().toLocaleString();

  return {
    props: {
      students,
      lastUpdatedAt,
    },
    revalidate: 30,
  };
}

export default function StudentsISR({ students, lastUpdatedAt }) {
  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial, sans-serif' }}>
      <h1>Students ISR Page</h1>
      <p style={{ color: 'gray', fontSize: '0.9rem' }}>
        This page automatically regenerates every 30 seconds.
      </p>

      <h2>Student List</h2>
      <ul>
        {students.map((student) => (
          <li key={student.id}>
            <strong>{student.name}</strong> – {student.major}
          </li>
        ))}
      </ul>

      <p style={{ marginTop: '1rem', fontStyle: 'italic' }}>
        Last updated at: {lastUpdatedAt}
      </p>
    </div>
  );
}
