document.addEventListener('DOMContentLoaded', function () {
  console.log('AI Weather App loaded');

  const searchInput = document.querySelector('.search-input');
  const searchBtn = document.querySelector('.search-btn');
  const mainContainer = document.querySelector('.main-container');
  const resultSection = document.querySelector('.result-section');
  const searchForm = document.querySelector('.search-form');

  // Create result container
  let resultContainer = document.createElement('div');
  resultContainer.className = 'result-container';
  resultSection.appendChild(resultContainer);

  function getWeatherIcon(condition) {
    const cond = (condition || '').toLowerCase();
    if (cond.includes('sun')) {
      // Sunny
      return `<svg width="96" height="96" viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="48" cy="48" r="24" fill="#FFD600"/><g stroke="#FFD600" stroke-width="6"><line x1="48" y1="8" x2="48" y2="28"/><line x1="48" y1="68" x2="48" y2="88"/><line x1="8" y1="48" x2="28" y2="48"/><line x1="68" y1="48" x2="88" y2="48"/><line x1="21.86" y1="21.86" x2="34.14" y2="34.14"/><line x1="61.86" y1="61.86" x2="74.14" y2="74.14"/><line x1="21.86" y1="74.14" x2="34.14" y2="61.86"/><line x1="61.86" y1="34.14" x2="74.14" y2="21.86"/></g></svg>`;
    } else if (cond.includes('rain')) {
      // Rainy
      return `<svg width="96" height="96" viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg"><ellipse cx="48" cy="56" rx="28" ry="16" fill="#90A4AE"/><ellipse cx="64" cy="48" rx="16" ry="12" fill="#B0BEC5"/><g stroke="#2196F3" stroke-width="4"><line x1="36" y1="76" x2="36" y2="88"/><line x1="48" y1="76" x2="48" y2="88"/><line x1="60" y1="76" x2="60" y2="88"/></g></svg>`;
    } else if (cond.includes('wind')) {
      // Windy
      return `<svg width="96" height="96" viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg"><g stroke="#90A4AE" stroke-width="6" stroke-linecap="round"><path d="M20 60 Q40 50 60 60 Q80 70 90 60"/><path d="M10 80 Q30 70 50 80 Q70 90 86 80"/><path d="M30 40 Q50 30 70 40"/></g></svg>`;
    } else if (cond.includes('fog')) {
      // Foggy
      return `<svg width="96" height="96" viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg"><ellipse cx="48" cy="60" rx="28" ry="14" fill="#B0BEC5"/><g stroke="#B0BEC5" stroke-width="6" stroke-linecap="round"><line x1="20" y1="80" x2="76" y2="80"/><line x1="28" y1="88" x2="68" y2="88"/><line x1="24" y1="72" x2="72" y2="72"/></g></svg>`;
    }
    // Default icon
    return `<svg width="96" height="96" viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg"><ellipse cx="48" cy="64" rx="32" ry="20" fill="#B0BEC5"/></svg>`;
  }

  function renderResult(data) {
    resultContainer.innerHTML = '';
    if (data && data.temperature !== 'N/A') {
      // Show weather info with icon
      resultContainer.innerHTML = `
                <div class="weather-info">
                    <div class="weather-icon">${getWeatherIcon(data.condition)}</div>
                    <h2>${data.location}</h2>
                    <p><strong>Temperature:</strong> ${data.temperature}</p>
                    <p><strong>Condition:</strong> ${data.condition}</p>
                    <p><strong>Humidity:</strong> ${data.humidity}</p>
                    <p><strong>Wind:</strong> ${data.wind}</p>
                </div>
            `;
    } else {
      // Show not found message with icon
      resultContainer.innerHTML = `
                <div class="not-found">
                    <div class="not-found-icon">
                        <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <circle cx="32" cy="32" r="30" stroke="#0a2342" stroke-width="4" fill="#e3f2fd"/>
                          <path d="M32 20v12" stroke="#0a2342" stroke-width="4" stroke-linecap="round"/>
                          <circle cx="32" cy="44" r="2.5" fill="#0a2342"/>
                        </svg>
                    </div>
                    <div class="not-found-text">Your location is not found!</div>
                </div>
            `;
    }
  }

  function searchWeather(e) {
    if (e) e.preventDefault();
    const location = searchInput.value.trim();
    if (!location) return;
    fetch(`http://localhost:4000/search?location=${encodeURIComponent(location)}`)
      .then(res => res.json())
      .then(data => renderResult(data))
      .catch(() => renderResult(null));
  }

  searchForm.addEventListener('submit', searchWeather);
  searchInput.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') {
      searchWeather();
    }
  });
}); 