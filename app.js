function Checkbox({ label, checked, indeterminate, onChange }) {
  const ref = React.useRef();

  React.useEffect(() => {
    if (ref.current) {
      ref.current.indeterminate = indeterminate;
    }
  }, [indeterminate]);

  return (
    <div>
      <input
        type="checkbox"
        ref={ref}
        checked={checked}
        onChange={onChange}
      />
      <label style={{ marginLeft: "8px" }}>{label}</label>
    </div>
  );
}

function NestedCheckboxes() {
  const [state, setState] = React.useState({
    selectAll: false,
    fruits: { apple: false, banana: false },
    vegetables: { carrot: false, potato: false },
  });

  const allFruits = Object.values(state.fruits);
  const allVegetables = Object.values(state.vegetables);

  const handleSelectAll = () => {
    const newValue = !state.selectAll;
    setState({
      selectAll: newValue,
      fruits: { apple: newValue, banana: newValue },
      vegetables: { carrot: newValue, potato: newValue },
    });
  };

  const handleCategory = (category) => {
    const newValue = !Object.values(state[category]).every(Boolean);
    setState((prev) => ({
      ...prev,
      [category]: Object.fromEntries(
        Object.keys(prev[category]).map((key) => [key, newValue])
      ),
      selectAll:
        category === "fruits"
          ? newValue && allVegetables.every(Boolean)
          : newValue && allFruits.every(Boolean),
    }));
  };

  const handleChild = (category, item) => {
    setState((prev) => {
      const updatedCategory = {
        ...prev[category],
        [item]: !prev[category][item],
      };

      const allChecked = Object.values(updatedCategory).every(Boolean);

      return {
        ...prev,
        [category]: updatedCategory,
        selectAll:
          (category === "fruits"
            ? allChecked && allVegetables.every(Boolean)
            : allChecked && allFruits.every(Boolean)),
      };
    });
  };

  return (
    <div>
      <h2>Task 2: Nested Checkboxes</h2>
      <Checkbox
        label="Select All"
        checked={state.selectAll}
        indeterminate={
          !state.selectAll &&
          (allFruits.some(Boolean) || allVegetables.some(Boolean))
        }
        onChange={handleSelectAll}
      />

      <div style={{ marginLeft: "20px" }}>
        <Checkbox
          label="Fruits"
          checked={allFruits.every(Boolean)}
          indeterminate={allFruits.some(Boolean) && !allFruits.every(Boolean)}
          onChange={() => handleCategory("fruits")}
        />
        <div style={{ marginLeft: "20px" }}>
          {Object.keys(state.fruits).map((fruit) => (
            <Checkbox
              key={fruit}
              label={fruit}
              checked={state.fruits[fruit]}
              onChange={() => handleChild("fruits", fruit)}
            />
          ))}
        </div>
      </div>

      <div style={{ marginLeft: "20px" }}>
        <Checkbox
          label="Vegetables"
          checked={allVegetables.every(Boolean)}
          indeterminate={
            allVegetables.some(Boolean) && !allVegetables.every(Boolean)
          }
          onChange={() => handleCategory("vegetables")}
        />
        <div style={{ marginLeft: "20px" }}>
          {Object.keys(state.vegetables).map((veg) => (
            <Checkbox
              key={veg}
              label={veg}
              checked={state.vegetables[veg]}
              onChange={() => handleChild("vegetables", veg)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <div>
      <header>
        <h1>DataVinci Assignment</h1>
      </header>
      <div className="container">
        <div className="sidebar">
          <h3>Task 1: Responsive Layout</h3>
          <p>This sidebar will move below on mobile view.</p>
        </div>
        <div className="content">
          <NestedCheckboxes />
        </div>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
