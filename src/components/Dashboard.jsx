export default function Dashboard({ username, itemCount }) {
  return (
    <section className="panel" data-testid="dashboard-panel">
      <h2 data-testid="dashboard-heading">Dashboard</h2>
      <p data-testid="dashboard-greeting">
        You are signed in as <strong>{username}</strong>.
      </p>
      <p data-testid="dashboard-item-count">
        Items in your list: <strong>{itemCount}</strong>
      </p>
      <p className="success" data-testid="login-success">
        Login successful. Explore Items or Contact from the navigation.
      </p>
    </section>
  );
}
