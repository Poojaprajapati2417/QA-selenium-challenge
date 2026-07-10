import { useState } from 'react';

export default function ItemList({ items, onAdd, onRemove }) {
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  function handleAdd(e) {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setError('Item name is required.');
      return;
    }
    setError('');
    onAdd(trimmed);
    setName('');
  }

  return (
    <section className="panel" data-testid="items-panel">
      <h2>Your items</h2>
      <form className="add-row" data-testid="add-item-form" onSubmit={handleAdd}>
        <input
          type="text"
          data-testid="item-name-input"
          placeholder="Item name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          aria-label="Item name"
        />
        <button type="submit" className="btn-primary" data-testid="add-item-button">
          Add item
        </button>
      </form>
      {error && (
        <p className="error" data-testid="add-item-error" role="alert">
          {error}
        </p>
      )}
      {items.length === 0 ? (
        <p className="empty" data-testid="items-empty">
          No items yet. Add one above.
        </p>
      ) : (
        <ul className="item-list" data-testid="items-list">
          {items.map((item) => (
            <li key={item.id} data-testid={`item-row-${item.name}`}>
              <span data-testid={`item-name-${item.name}`}>{item.name}</span>
              <button
                type="button"
                className="btn-secondary"
                data-testid={`remove-item-${item.name}`}
                onClick={() => onRemove(item.id)}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
      <p className="success" data-testid="items-count" hidden={items.length === 0}>
        {items.length} item{items.length === 1 ? '' : 's'} in list
      </p>
    </section>
  );
}
