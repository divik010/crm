export default function ChartDisplay({ result }) {
  if (!result) {
    return (
      <div className="card results-placeholder">
        <div className="icon">☽ ✦ ☉</div>
        <p>
          Enter your birth details to generate a personalized chart and discover
          gemstones aligned with your cosmic blueprint.
        </p>
      </div>
    );
  }

  const { chart, recommendations, summary, name } = result;

  return (
    <div className="card">
      <h2 className="card-title">✦ Chart for {name}</h2>

      <div className="summary-box">{summary}</div>

      <div className="chart-grid">
        <div className="chart-item">
          <div className="label">Sun Sign</div>
          <div className="symbol">{chart.sunSign.symbol}</div>
          <div className="value">{chart.sunSign.name}</div>
          <div className="meta">{chart.sunSign.element} · {chart.sunSign.ruler}</div>
        </div>

        <div className="chart-item">
          <div className="label">Moon Sign</div>
          <div className="symbol">{chart.moonSign.symbol}</div>
          <div className="value">{chart.moonSign.name}</div>
          <div className="meta">{chart.moonSign.element} · {chart.moonSign.ruler}</div>
        </div>

        <div className="chart-item">
          <div className="label">Ascendant</div>
          <div className="symbol">{chart.ascendant.symbol}</div>
          <div className="value">{chart.ascendant.name}</div>
          <div className="meta">{chart.ascendant.element} · {chart.ascendant.ruler}</div>
        </div>

        <div className="chart-item">
          <div className="label">Life Path</div>
          <div className="symbol">#{chart.lifePathNumber}</div>
          <div className="value">Numerology</div>
          <div className="meta">Birth Day: {chart.birthDayNumber}</div>
        </div>
      </div>

      <h3 className="gemstones-title">Recommended Gemstones</h3>

      <div className="gemstone-list">
        {recommendations.map((gem, index) => (
          <div key={`${gem.name}-${index}`} className="gemstone-card">
            <div
              className="gemstone-swatch"
              style={{ background: `radial-gradient(circle at 30% 30%, ${gem.color}, ${gem.color}88)` }}
            />
            <div>
              <div className="gemstone-name">{gem.name}</div>
              <span className="gemstone-weight">{gem.weight}</span>
              <div className="gemstone-reason">{gem.reason}</div>
              <div className="gemstone-benefits">{gem.benefits}</div>
              <div className="gemstone-meta">
                <span>Chakra: {gem.chakra}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
