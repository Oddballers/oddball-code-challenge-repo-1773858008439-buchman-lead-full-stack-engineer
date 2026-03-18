import React, { useEffect, useState } from "react";

type Activity = {
  id: string;
  author: string;
  message: string;
  createdAt: string;
};

type ActivitiesResponse = {
  items: Activity[];
  count: number;
};

const API_BASE_URL = "http://localhost:3001";

export default function App() {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [author, setAuthor] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    void loadActivities();
  }, []);

  async function loadActivities() {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`${API_BASE_URL}/activities`);
      if (!response.ok) {
        throw new Error("Failed to load activities");
      }

      const data: ActivitiesResponse = await response.json();
      setActivities(data.items);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const response = await fetch(`${API_BASE_URL}/activities`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ author, message })
      });

      if (!response.ok) {
        const data = await response.json().catch(() => ({ error: "Failed to create activity" }));
        throw new Error(data.error || "Failed to create activity");
      }

      setAuthor("");
      setMessage("");
      await loadActivities();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main style={{ maxWidth: 720, margin: "0 auto", padding: 24, fontFamily: "Arial, sans-serif" }}>
      <h1>Team Activity Dashboard</h1>
      <p>Share a recent update and review recent team activity.</p>

      <section style={{ marginBottom: 24, padding: 16, border: "1px solid #ddd", borderRadius: 8 }}>
        <h2>Add Activity</h2>
        <form onSubmit={handleSubmit} style={{ display: "grid", gap: 12 }}>
          <label>
            <div style={{ marginBottom: 4 }}>Author</div>
            <input
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="Your name"
              style={{ width: "100%", padding: 8 }}
            />
          </label>

          <label>
            <div style={{ marginBottom: 4 }}>Message</div>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="What did you accomplish?"
              rows={4}
              style={{ width: "100%", padding: 8 }}
            />
          </label>

          <button type="submit" disabled={submitting} style={{ width: 160, padding: 10 }}>
            {submitting ? "Submitting..." : "Submit Update"}
          </button>
        </form>
      </section>

      <section style={{ padding: 16, border: "1px solid #ddd", borderRadius: 8 }}>
        <h2>Recent Activity</h2>
        {loading && <p>Loading activities...</p>}
        {error && <p style={{ color: "crimson" }}>{error}</p>}
        {!loading && activities.length === 0 && <p>No activity yet.</p>}
        <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 12 }}>
          {activities.map((activity) => (
            <li key={activity.id} style={{ padding: 12, border: "1px solid #eee", borderRadius: 6 }}>
              <div style={{ fontWeight: 700 }}>{activity.author}</div>
              <div style={{ margin: "6px 0" }}>{activity.message}</div>
              <div style={{ fontSize: 12, color: "#666" }}>{new Date(activity.createdAt).toLocaleString()}</div>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
