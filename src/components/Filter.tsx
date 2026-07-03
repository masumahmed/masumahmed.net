import "../styles/Filter.scss";

function Filter({ filter }: any) {
  const handleFilter = (event: any) => {
    filter.setFilter(event.target.value);
  };

  return (
    <>
      <div className="filter">
        <h4>Filter: </h4>
        <select className="selected" onChange={handleFilter}>
          <option selected value="*">
            All
          </option>
          <option value="C++">C++</option>
          <option value="Website">Website</option>
          <option value="Web App">Web App</option>
          <option value="Web Design">Web Design</option>
        </select>
      </div>
    </>
  );
}

export default Filter;
