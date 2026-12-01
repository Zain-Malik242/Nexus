export default function StatCard({
  label,
  value,
  unit,
  change,
  icon: Icon,
  color
}) {
  return (
    <article className="stat-card">
      <div className="stat-top">
        <span>{label}</span>
        <div className={`stat-icon ${color}`}>
          <Icon size={19} />
        </div>
      </div>

      <div className="stat-value">
        {value}
        {unit && <span className="stat-unit">{unit}</span>}
      </div>

      <div className="stat-foot">
        <span className="positive">{change}</span>
        <span>since last cycle</span>
      </div>

      <div className={`stat-decoration ${color}-decoration`} />
    </article>
  );
}
