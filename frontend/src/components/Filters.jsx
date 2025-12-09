import React from 'react'

export default function Filters({ categories = [], onChange }){
  return (
    <aside className="filters-panel glass-panel">
      <h3>Фильтры</h3>

      <section className="filter-section">
        <h4>Сортировка по цене</h4>
        <label><input type="radio" name="sort" value="" onChange={e=> onChange && onChange({ sort: '' })} /> По возрастанию</label>
        <label><input type="radio" name="sort" value="price_desc" onChange={e=> onChange && onChange({ sort: 'price_desc' })} /> По убыванию</label>
      </section>

      <hr />

      <section className="filter-section">
        <h4>Категории</h4>
        {categories.map(c => (
          <label key={c} className="cat-item"><input type="checkbox" onChange={e=> onChange && onChange({ category: e.target.checked ? c : '' })} /> {c}</label>
        ))}
      </section>

      <div style={{marginTop:16}}>
        <button className="btn-primary" onClick={()=>onChange && onChange({ apply: true })}>Применить</button>
      </div>
    </aside>
  )
}
