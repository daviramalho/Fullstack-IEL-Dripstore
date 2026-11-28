import './styles.css';

export default function FilterGroup({ title, inputType = 'checkbox', options = [], name, selected = [], onChange }) {
  const groupName = name || title;
  return (
    <fieldset className="filter-group">
      <legend>{title}</legend>
      {options.map((opt) => {
        const value = opt.value ?? opt.text;
        return (
          <label key={value}>
            <input
              type={inputType}
              name={groupName}
              value={value}
              checked={selected.includes(value)}
              onChange={(e) => onChange?.(value, e.target.checked)}
            />
            {opt.text}
          </label>
        );
      })}
    </fieldset>
  );
}
