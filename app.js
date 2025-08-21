 const API_KEY = "63b1c4d77d9544a49f481733252008";
    const FORECAST_URL = "https://api.weatherapi.com/v1/forecast.json";

    const els = {
      input: document.getElementById('locationInput'),
      search: document.getElementById('searchBtn'),
      cBtn: document.getElementById('cBtn'),
      fBtn: document.getElementById('fBtn'),
      result: document.getElementById('result'),
      locName: document.getElementById('locName'),
      locTime: document.getElementById('locTime'),
      icon: document.getElementById('icon'),
      condText: document.getElementById('condText'),
      temp: document.getElementById('temp'),
      forecast: document.getElementById('forecast'),
      error: document.getElementById('error'),
      themeToggle: document.getElementById('themeToggle'),
      background: document.getElementById('background'),
      character: document.getElementById('character')
    };

    let useCelsius = true;

    els.cBtn.addEventListener('click', ()=>{ useCelsius = true; els.cBtn.classList.add('active'); els.fBtn.classList.remove('active'); });
    els.fBtn.addEventListener('click', ()=>{ useCelsius = false; els.fBtn.classList.add('active'); els.cBtn.classList.remove('active'); });

    els.search.addEventListener('click', ()=>{
      const q = els.input.value.trim();
      if(q) getWeather(q);
    });
    els.input.addEventListener('keydown', e=>{ if(e.key==='Enter'){ els.search.click(); }});

    async function getWeather(query){
      try{
        const res = await fetch(`${FORECAST_URL}?key=${API_KEY}&q=${encodeURIComponent(query)}&days=5&aqi=yes`);
        if(!res.ok) throw new Error("API error");
        const data = await res.json();
        renderWeather(data);
      }catch(e){
        els.error.textContent = "Failed to fetch weather.";
      }
    }

    function renderWeather(data){
      els.locName.textContent = `${data.location.name}, ${data.location.country}`;
      els.locTime.textContent = new Date(data.location.localtime).toLocaleString();
      els.condText.textContent = data.current.condition.text;
      els.icon.src = `https:${data.current.condition.icon}`;
      els.temp.textContent = useCelsius ? Math.round(data.current.temp_c)+"°C" : Math.round(data.current.temp_f)+"°F";

      els.forecast.innerHTML = "";
      data.forecast.forecastday.forEach(day=>{
        const d = new Date(day.date);
        const div = document.createElement('div');
        div.className = 'dayCard';
        div.innerHTML = `
          <p>${d.toLocaleDateString(undefined,{weekday:'short'})}</p>
          <img src="https:${day.day.condition.icon}" alt="" />
          <p>${useCelsius ? Math.round(day.day.avgtemp_c)+"°C" : Math.round(day.day.avgtemp_f)+"°F"}</p>
        `;
        els.forecast.appendChild(div);
      });

      renderMascot(data.current.condition.text.toLowerCase());
      els.result.classList.add('show');
    }

    function renderMascot(condition){
      els.character.innerHTML = "";
      const img = document.createElement('img');
      img.className = 'mascot';

      // Replace with your Solo Leveling images saved locally in /images
      let src = "solo.jpg";
      let speech = "It's a bright day!";
      if(condition.includes("rain")) { src = "itachi.jpg"; speech = "Take an umbrella, it's raining!"; }
      else if(condition.includes("snow")) { src = "Baki.jpg"; speech = "Stay warm, it's snowing!"; }
      else if(condition.includes("cloud")) { src = "Tanjiro.jpg"; speech = "Cloudy skies today."; }

      img.src = src;

      // randomize position (corners)
      const positions = [
        {bottom:"20px", left:"20px"},
        {bottom:"20px", right:"20px"},
        {top:"20px", left:"20px"},
        {top:"20px", right:"20px"}
      ];
      const pos = positions[Math.floor(Math.random()*positions.length)];
      Object.assign(img.style, pos);

      // create speech bubble
      const bubble = document.createElement('div');
      bubble.className = 'speech';
      bubble.textContent = speech;

      // position speech relative to mascot corner
      if(pos.bottom){ bubble.style.bottom = (parseInt(pos.bottom)+210)+"px"; }
      if(pos.top){ bubble.style.top = (parseInt(pos.top)+210)+"px"; }
      if(pos.left){ bubble.style.left = pos.left; }
      if(pos.right){ bubble.style.right = pos.right; }

      els.character.appendChild(img);
      els.character.appendChild(bubble);
    }

    els.themeToggle.addEventListener('click', ()=>{
      const isLight = document.body.getAttribute('data-theme')==='light';
      document.body.setAttribute('data-theme', isLight? 'dark':'light');
    });

    function createBubbles(){
      for(let i=0;i<15;i++){
        const b=document.createElement('div');
        b.className='bubble';
        b.style.width=b.style.height=`${Math.random()*40+20}px`;
        b.style.left=`${Math.random()*100}%`;
        b.style.animationDuration=`${10+Math.random()*20}s`;
        els.background.appendChild(b);
      }
    }
    createBubbles();
