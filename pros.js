'use strict';

// Função para obter a previsão do tempo
const obterPrevisao = async () => {

    const cidade = document.getElementById('cidade').value;
    const resultado = document.getElementById('resultado');

    // Verifica se digitou a cidade
    if (cidade === '') {
        resultado.innerHTML = 'Digite uma cidade.';
        return;
    }

    // Buscar latitude e longitude
    const geoURL = `https://geocoding-api.open-meteo.com/v1/search?name=${cidade}&count=1&language=pt&format=json`;

    const respostaGeo = await fetch(geoURL);
    const dadosGeo = await respostaGeo.json();

    // Cidade não encontrada
    if (!dadosGeo.results || dadosGeo.results.length === 0) {
        resultado.innerHTML = 'Cidade não encontrada';
        return;
    }

    const lat = dadosGeo.results[0].latitude;
    const lon = dadosGeo.results[0].longitude;
    const nomeCidade = dadosGeo.results[0].name;

    // Buscar previsão do tempo
    const climaURL = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code`;

    const respostaClima = await fetch(climaURL);
    const dadosClima = await respostaClima.json();

    const temp = dadosClima.current.temperature_2m;
    const codigo = dadosClima.current.weather_code;

    let clima = '';

    if (codigo === 0) clima = '☀️ Céu limpo';
    else if (codigo <= 3) clima = '⛅ Parcialmente nublado';
    else if (codigo <= 67) clima = '🌧️ Chuva';
    else clima = '☁️ Tempo variável';

    resultado.innerHTML = `
        <h2>${nomeCidade}</h2>
        <p>🌡️ Temperatura: ${temp}°C</p>
        <p>${clima}</p>
    `;
    
};