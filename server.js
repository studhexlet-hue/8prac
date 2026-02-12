<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>IP геолокация — Практическая работа №8</title>
  <style>
    /* Минималистичный, читаемый интерфейс */
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
      font-family: system-ui, -apple-system, 'Segoe UI', Roboto, Arial, sans-serif;
    }

    body {
      background: linear-gradient(145deg, #f5f7fa 0%, #e9edf2 100%);
      min-height: 100vh;
      display: flex;
      justify-content: center;
      align-items: center;
      padding: 20px;
    }

    .card {
      max-width: 750px;
      width: 100%;
      background: rgba(255, 255, 255, 0.85);
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
      box-shadow: 0 10px 25px rgba(0, 20, 40, 0.1);
      border-radius: 32px;
      padding: 30px;
      border: 1px solid rgba(255, 255, 255, 0.5);
    }

    h1 {
      font-size: 1.9rem;
      font-weight: 600;
      margin-bottom: 8px;
      color: #0b2f4e;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    h1::before {
      content: '🌐';
      font-size: 1.8rem;
    }

    h2 {
      font-size: 1.3rem;
      font-weight: 500;
      color: #1e4a6b;
      margin-top: 20px;
      margin-bottom: 12px;
      border-bottom: 2px solid #b0c7db;
      padding-bottom: 6px;
    }

    .info-grid {
      background: white;
      border-radius: 20px;
      padding: 22px 25px;
      margin: 15px 0 10px;
      box-shadow: inset 0 1px 4px rgba(0,0,0,0.02), 0 4px 12px rgba(0,20,30,0.05);
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px 25px;
    }

    .info-item {
      display: flex;
      flex-direction: column;
    }

    .info-label {
      font-size: 0.8rem;
      text-transform: uppercase;
      letter-spacing: 1px;
      font-weight: 600;
      color: #4b6f8a;
    }

    .info-value {
      font-size: 1.25rem;
      font-weight: 600;
      color: #0a3142;
      word-break: break-word;
      line-height: 1.4;
    }

    .info-value small {
      font-size: 0.9rem;
      font-weight: 400;
      color: #3d5c70;
    }

    button {
      background: #1e4a6b;
      border: none;
      padding: 14px 28px;
      border-radius: 50px;
      font-size: 1.1rem;
      font-weight: 500;
      color: white;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      cursor: pointer;
      transition: 0.2s;
      border: 1px solid rgba(255,255,255,0.2);
      box-shadow: 0 6px 14px rgba(26, 67, 113, 0.2);
      width: 100%;
    }

    button:hover {
      background: #0f3b55;
      transform: translateY(-2px);
      box-shadow: 0 10px 20px rgba(17, 55, 80, 0.25);
    }

    button:active {
      transform: translateY(1px);
      box-shadow: 0 4px 12px rgba(0,0,0,0.1);
    }

    .error {
      background: #ffe3e0;
      border-left: 8px solid #c23b3b;
      color: #701c1c;
      padding: 16px 20px;
      border-radius: 18px;
      margin: 15px 0 5px;
      font-weight: 500;
      display: flex;
      align-items: center;
      gap: 12px;
      font-size: 1rem;
    }

    .history-list {
      list-style: none;
      background: white;
      border-radius: 18px;
      padding: 10px 5px;
      max-height: 240px;
      overflow-y: auto;
      box-shadow: inset 0 0 0 1px rgba(0,0,0,0.02), 0 2px 6px rgba(0,0,0,0.02);
    }

    .history-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 10px 16px;
      border-bottom: 1px solid #e2eaf0;
      font-size: 0.95rem;
    }

    .history-item:last-child {
      border-bottom: none;
    }

    .history-ip {
      font-weight: 700;
      color: #144a66;
    }

    .history-loc {
      color: #3f5e70;
    }

    .history-time {
      font-size: 0.75rem;
      color: #6a7e8b;
      background: #eef3f7;
      padding: 4px 10px;
      border-radius: 40px;
    }

    .loading {
      color: #2b5f7a;
      font-weight: 500;
      padding: 12px 0;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .loading::after {
      content: "...";
      animation: pulse 1.4s infinite;
    }

    @keyframes pulse {
      0% { opacity: 0.3; }
      100% { opacity: 1; }
    }

    .footer-note {
      font-size: 0.75rem;
      color: #5c7584;
      margin-top: 20px;
      text-align: center;
      border-top: 1px dashed #b8ccd9;
      padding-top: 18px;
    }
  </style>
</head>
<body>
  <div class="card">
    <h1>Геолокация по IP</h1>
    <p style="color: #2c5a70; margin-bottom: 10px;">Ваши данные определяются автоматически</p>

    <!-- Кнопка повторного запроса -->
    <button id="refreshBtn">
      <span style="font-size:1.3rem;">↻</span> Повторить запрос
    </button>

    <!-- Блок текущей информации об IP и геолокации -->
    <div id="infoContainer">
      <div class="loading" id="loadingIndicator">⏳ Получение данных</div>
    </div>

    <!-- Сообщение об ошибке (скрыто по умолчанию) -->
    <div id="errorContainer" class="error" style="display: none;"></div>

    <!-- Блок истории (последние 5 запросов) -->
    <div id="historySection">
      <h2>📋 История запросов</h2>
      <ul id="historyList" class="history-list">
        <li style="padding: 16px; text-align: center; color: #5a7684;">История пуста</li>
      </ul>
    </div>
    <div class="footer-note">
      Данные: ipify.org • ipinfo.io • ip-api.com (резервный)
    </div>
  </div>

  <script>
    (function() {
      "use strict";

      // --- Элементы DOM ---
      const refreshBtn = document.getElementById('refreshBtn');
      const infoContainer = document.getElementById('infoContainer');
      const errorContainer = document.getElementById('errorContainer');
      const historyListEl = document.getElementById('historyList');

      // --- Константы API ---
      const IP_API_URL = 'https://api.ipify.org/?format=json';   // получение внешнего IP
      const IPINFO_URL = 'https://ipinfo.io/';                 // базовый URL ipinfo.io
      const IPAPI_URL = 'https://ip-api.com/json/';            // резервное API

      // --- Ключ для localStorage ---
      const STORAGE_KEY = 'ip_geo_history';

      // --- Состояние загрузки ---
      let isLoading = false;

      // --- Утилита для форматирования координат (из 'loc' ipinfo) ---
      function formatCoordinates(locString) {
        if (!locString) return '—';
        return locString.replace(',', ' • ');
      }

      // --- Получение IP через api.ipify.org ---
      async function fetchUserIP() {
        const response = await fetch(IP_API_URL);
        if (!response.ok) {
          throw new Error(`IP сервис недоступен (статус: ${response.status})`);
        }
        const data = await response.json();
        if (!data || !data.ip) {
          throw new Error('Не удалось определить IP-адрес');
        }
        return data.ip;
      }

      // --- Запрос геоданных через ipinfo.io (основной) ---
      async function fetchGeoFromIpinfo(ip) {
        // Используем эндпоинт /geo, как в задании
        const url = `${IPINFO_URL}${ip}/geo`;
        const res = await fetch(url);
        if (!res.ok) {
          throw new Error(`ipinfo.io: ${res.status} ${res.statusText}`);
        }
        const data = await res.json();

        // Проверяем, что пришли необходимые поля
        if (!data || !data.city) {
          throw new Error('Неполные данные от ipinfo.io');
        }

        // Приводим к единому формату
        return {
          ip: data.ip || ip,
          city: data.city || '—',
          region: data.region || '—',
          country: data.country || '—',
          timezone: data.timezone || '—',
          loc: data.loc || null,        // координаты "широта,долгота"
          source: 'ipinfo.io'
        };
      }

      // --- Резервное API: ip-api.com (без ключа, fields — только нужное) ---
      async function fetchGeoFromIpApi(ip) {
        // Запрашиваем только необходимые поля для экономии трафика и скорости
        const fields = 'status,country,city,regionName,timezone,lat,lon,query';
        const url = `${IPAPI_URL}${ip}?fields=${fields}`;
        const res = await fetch(url);
        if (!res.ok) {
          throw new Error(`ip-api.com: ${res.status}`);
        }
        const data = await res.json();

        if (data.status !== 'success') {
          throw new Error(data.message || 'ip-api не смог определить геолокацию');
        }

        // Преобразуем в формат, аналогичный ipinfo
        return {
          ip: data.query || ip,
          city: data.city || '—',
          region: data.regionName || '—',
          country: data.country || '—',
          timezone: data.timezone || '—',
          loc: (data.lat && data.lon) ? `${data.lat},${data.lon}` : null,
          source: 'ip-api.com'
        };
      }

      // --- Основная функция получения геолокации с fallback ---
      async function fetchGeoWithFallback(ip) {
        try {
          // Пробуем ipinfo
          return await fetchGeoFromIpinfo(ip);
        } catch (ipinfoError) {
          console.warn('ipinfo.io недоступен, пробуем ip-api.com', ipinfoError);
          try {
            // Пробуем резервный ip-api.com
            return await fetchGeoFromIpApi(ip);
          } catch (ipapiError) {
            // Если оба упали — выбрасываем объединённую ошибку
            throw new Error(`Геосервисы не отвечают. ipinfo: ${ipinfoError.message}, ip-api: ${ipapiError.message}`);
          }
        }
      }

      // --- Отображение данных на странице ---
      function renderCurrentInfo(data) {
        // Скрываем индикатор загрузки
        infoContainer.innerHTML = ''; 

        const grid = document.createElement('div');
        grid.className = 'info-grid';

        // Функция-помощник для добавления строк
        function addItem(label, value, smallHint = '') {
          const item = document.createElement('div');
          item.className = 'info-item';
          item.innerHTML = `
            <span class="info-label">${label}</span>
            <span class="info-value">${value} ${smallHint ? `<small>${smallHint}</small>` : ''}</span>
          `;
          grid.appendChild(item);
        }

        addItem('🌍 IP-адрес', data.ip);
        addItem('🏙️ Город', data.city);
        addItem('🗺️ Регион', data.region);
        addItem('🇷🇺 Страна', data.country);
        addItem('⏱️ Часовой пояс', data.timezone || '—');
        
        // Координаты, если есть
        if (data.loc) {
          addItem('📍 Координаты', formatCoordinates(data.loc), data.source ? `источник: ${data.source}` : '');
        } else {
          addItem('📍 Координаты', '—', data.source ? `источник: ${data.source}` : '');
        }

        infoContainer.appendChild(grid);
      }

      // --- Отображение ошибки ---
      function showError(message) {
        errorContainer.style.display = 'flex';
        errorContainer.innerHTML = `<span style="font-size:1.5rem;">⚠️</span> ${message}`;
        // Очищаем предыдущую информацию и показываем заглушку
        infoContainer.innerHTML = '<div class="loading" style="justify-content:center;">Не удалось загрузить данные</div>';
      }

      // --- Скрыть ошибку ---
      function hideError() {
        errorContainer.style.display = 'none';
        errorContainer.innerHTML = '';
      }

      // --- Сохранить успешный запрос в localStorage (история, максимум 5) ---
      function saveHistoryEntry(geoData) {
        try {
          const history = getHistory();

          // Создаём запись с временной меткой
          const entry = {
            ip: geoData.ip,
            city: geoData.city,
            region: geoData.region,
            country: geoData.country,
            timezone: geoData.timezone || '—',
            timestamp: new Date().toLocaleString('ru-RU', { hour12: false, hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit', year: 'numeric' })
          };

          // Добавляем в начало
          history.unshift(entry);

          // Оставляем только последние 5
          if (history.length > 5) history.pop();

          localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
        } catch (e) {
          console.warn('Не удалось сохранить историю', e);
        }
      }

      // --- Получить массив истории из localStorage ---
      function getHistory() {
        try {
          const stored = localStorage.getItem(STORAGE_KEY);
          return stored ? JSON.parse(stored) : [];
        } catch {
          return [];
        }
      }

      // --- Отрисовать историю в блоке <ul> ---
      function renderHistory() {
        const history = getHistory();

        if (!history.length) {
          historyListEl.innerHTML = '<li style="padding: 16px; text-align: center; color: #5a7684;">⏳ История пуста — выполните запрос</li>';
          return;
        }

        const fragment = document.createDocumentFragment();

        history.forEach(entry => {
          const li = document.createElement('li');
          li.className = 'history-item';
          li.innerHTML = `
            <span>
              <span class="history-ip">${entry.ip}</span>
              <span class="history-loc"> · ${entry.city || '?'}, ${entry.country || '?'}</span>
            </span>
            <span class="history-time">${entry.timestamp}</span>
          `;
          fragment.appendChild(li);
        });

        historyListEl.innerHTML = '';
        historyListEl.appendChild(fragment);
      }

      // --- Полный цикл: IP → гео → отображение + история ---
      async function loadIPAndGeo() {
        // Предотвращаем повторные запуски
        if (isLoading) return;
        isLoading = true;

        // Показываем загрузку, прячем старую ошибку
        hideError();
        infoContainer.innerHTML = '<div class="loading">⏳ Запрос к серверам</div>';

        try {
          // 1. Получаем IP
          const ip = await fetchUserIP();

          // 2. Получаем геоданные (с автоматическим fallback)
          const geoData = await fetchGeoWithFallback(ip);

          // 3. Отображаем информацию
          renderCurrentInfo(geoData);

          // 4. Сохраняем в историю и обновляем отображение истории
          saveHistoryEntry(geoData);
          renderHistory();

        } catch (error) {
          console.error('Ошибка при выполнении запроса:', error);
          showError(`Не удалось получить данные: ${error.message || 'Неизвестная ошибка'}`);
          // В случае ошибки — в info остаётся либо загрузка, либо заглушка, убираем загрузку
          if (infoContainer.querySelector('.loading')) {
            infoContainer.innerHTML = '<div class="loading" style="color: #a03a3a;">❌ Загрузка не удалась</div>';
          }
        } finally {
          isLoading = false;
        }
      }

      // --- Инициализация: загружаем данные при старте и показываем историю ---
      function init() {
        renderHistory();  // отобразить сохранённую историю
        loadIPAndGeo();   // автоматический запрос

        // Кнопка повторного запроса
        refreshBtn.addEventListener('click', (e) => {
          e.preventDefault();
          loadIPAndGeo();
        });
      }

      // Запуск
      init();
    })();
  </script>
</body>
</html>