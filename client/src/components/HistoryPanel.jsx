export default function HistoryPanel({ history, onSelect }) {
  if (!history.length) return null;

  return (
    <section className="history-section">
      <h2 className="card-title">Recent Readings</h2>
      <div className="history-list">
        {history.map((item) => (
          <div
            key={item._id}
            className="history-item"
            onClick={() => onSelect(item)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && onSelect(item)}
          >
            <div>
              <div className="name">{item.name}</div>
              <div className="details">
                {item.dateOfBirth} · {item.placeOfBirth} · {item.chart?.sunSign?.name}
              </div>
            </div>
            <div className="details">
              {new Date(item.createdAt).toLocaleDateString()}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
