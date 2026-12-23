import "../styles/AnalysisCard.css";

export default function AnalysisCard({ analysis }) {
  return (
    <section className="analysis-card" aria-label="AI Analysis">
      <div className="analysis-card__header">
        <h3 className="analysis-card__title">AI Analysis</h3>
        <span className="analysis-card__badge">Gemini</span>
      </div>

      <div className="analysis-card__grid">
        <div className="analysis-section analysis-section--strengths">
          <h4 className="analysis-section__title">Strengths</h4>
          <ul className="analysis-list">
            {analysis.strengths.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
        </div>

        <div className="analysis-section analysis-section--weaknesses">
          <h4 className="analysis-section__title">Weaknesses</h4>
          <ul className="analysis-list">
            {analysis.weaknesses.map((w, i) => (
              <li key={i}>{w}</li>
            ))}
          </ul>
        </div>

        <div className="analysis-section analysis-section--skills">
          <h4 className="analysis-section__title">Skill Summary</h4>
          <ul className="analysis-list">
            {analysis.skill_summary.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
        </div>

        <div className="analysis-section analysis-section--roles">
          <h4 className="analysis-section__title">Recommended Roles</h4>
          <ul className="analysis-tags">
            {analysis.recommended_roles.map((r, i) => (
              <li key={i} className="analysis-tag">
                {r}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
