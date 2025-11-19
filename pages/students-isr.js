// pages/students-isr.js
export async function getStaticProps() {
  let students = [];
  let lastUpdatedAt = new Date().toLocaleString();

  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");

    if (!res.ok) {
      throw new Error(`Failed to fetch: ${res.status}`);
    }

    students = await res.json();
  } catch (error) {
    console.error("Error fetching students:", error);

    // Fallback mock data so page still renders
    students = [
      { id: 1, name: "Alice Example", email: "alice@example.com" },
      { id: 2, name: "Bob Example", email: "bob@example.com" },
    ];
  }

  return {
    props: {
      students,
      lastUpdatedAt,
    },
    revalidate: 30, // ISR: regenerate every 30 seconds
  };
}

export default function StudentsISR({ students, lastUpdatedAt }) {
  return (
    <main
      style={{
        maxWidth: "800px",
        margin: "2rem auto",
        padding: "2rem",
        fontFamily: "system-ui, sans-serif",
        backgroundColor: "#f9fafb",
        borderRadius: "8px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
      }}
    >
      <header style={{ marginBottom: "1.5rem" }}>
        <h1 style={{ margin: 0, fontSize: "2rem", color: "#1a202c" }}>
          🎓 Students ISR Page
        </h1>
        <p style={{ color: "#718096", fontSize: "0.95rem" }}>
          This page regenerates every <strong>30 seconds</strong> using ISR.
        </p>
      </header>

      <section>
        <h2 style={{ fontSize: "1.5rem", marginBottom: "1rem", color: "#2d3748" }}>
          Student List
        </h2>

        {students.length > 0 ? (
          <ul style={{ listStyle: "none", padding: 0 }}>
            {students.map((student) => (
              <li
                key={student.id}
                style={{
                  background: "#fff",
                  padding: "1rem",
                  marginBottom: "0.75rem",
                  borderRadius: "6px",
                  border: "1px solid #e2e8f0",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span>
                  <strong style={{ color: "#2b6cb0" }}>{student.name}</strong>
                  <br />
                  <span style={{ fontSize: "0.9rem", color: "#4a5568" }}>
                    {student.email}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p style={{ color: "red", fontWeight: "bold" }}>
            No students available at the moment.
          </p>
        )}
      </section>

      <footer style={{ marginTop: "2rem", textAlign: "center" }}>
        <p style={{ fontStyle: "italic", color: "#4a5568" }}>
          Last updated at: {lastUpdatedAt}
        </p>
        <button
          onClick={() => window.location.reload()}
          style={{
            marginTop: "1rem",
            padding: "0.6rem 1.2rem",
            backgroundColor: "#2b6cb0",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            fontSize: "0.95rem",
            transition: "background 0.2s ease",
          }}
          onMouseOver={(e) => (e.target.style.backgroundColor = "#2c5282")}
          onMouseOut={(e) => (e.target.style.backgroundColor = "#2b6cb0")}
        >
          🔄 Refresh Page
        </button>
      </footer>
    </main>
  );
}
