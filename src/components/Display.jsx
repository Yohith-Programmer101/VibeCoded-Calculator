function Display({ value }) {
  return (
    <div className="calc-display" aria-live="polite">
      <span className="display-value" key={value}>{value}</span>
    </div>
  );
}

export default Display;
