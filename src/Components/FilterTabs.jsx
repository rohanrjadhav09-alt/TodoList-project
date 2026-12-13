import React from 'react';

function FilterTabs({ filter, setFilter }) {
  const tabs = ['Active', 'Completed', 'All'];

  return (
    <div className="d-flex justify-content-center gap-3 mb-4">
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => setFilter(tab)}
          className={`btn rounded-pill px-4 fw-semibold ${
            filter === tab
              ? 'btn-light text-dark'
              : 'btn-outline-light'
          }`}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}

export default FilterTabs;