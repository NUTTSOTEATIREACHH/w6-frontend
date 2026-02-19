import Data from './data.js';

function App() {
  return <>
    <div class="cards-view">
      <div class="cards-grid">
          {Data.map(x => 
            <div class="card">
              <h4>{x.name}</h4>
              <small>{x.small}</small>
              <p>{x.desc}</p>
            </div>
          )}
      </div>
    </div>
  </>;
}

export default App;
