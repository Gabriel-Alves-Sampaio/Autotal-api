# 🌤️ Weather App - Previsão do Tempo

Uma aplicação web moderna, responsiva e minimalista para consulta de previsão do tempo em tempo real de qualquer cidade. O projeto destaca-se pela interface avançada com efeitos visuais de **Glassmorphism (Efeito Vidro)** e interações 3D dinâmicas.

---

## 🚀 Demonstração Visual e Estilo

A interface foi projetada com foco em design e experiência do usuário (UX/UI), apresentando:
* **Fundo Animado:** Gradiente fluido em movimento contínuo através de CSS Keyframes.
* **Glassmorphism Avançado:** Uso de `backdrop-filter` para simular vidro lapidado com reflexos realistas.
* **Efeito Parallax 3D:** Inclinação dinâmica sutil no efeito `:hover` que reage ao ponteiro do mouse, destacando os textos do fundo do card.
* **Resultados Inteligentes:** A área de resposta utiliza a pseudo-classe `:empty` do CSS para permanecer oculta até que uma cidade válida seja consultada.

---

## 🛠️ Tecnologias Utilizadas

O projeto foi desenvolvido puramente com tecnologias nativas da web (Vanilla Architecture), sem a necessidade de frameworks externos:

* **HTML5:** Estruturação semântica da aplicação.
* **CSS3 Avançado:** Animações complexas, gradientes, transformações 3D e propriedades de desfoque de fundo.
* **JavaScript (ES6+):** Manipulação assíncrona do DOM, tratamento de condições e consumo de APIs utilizando `async/await` e `fetch`.

---

## ⚙️ Como Funciona o Consumo de APIs

A aplicação utiliza um fluxo inteligente de requisições encadeadas utilizando a API pública e gratuita **Open-Meteo**:

1.  **Geocodificação:** O usuário digita o nome de uma cidade. O JavaScript faz uma requisição para a `Geocodification API` para converter o nome do texto em coordenadas geográficas exatas (**Latitude** e **Longitude**).
2.  **Previsão do Tempo:** Com as coordenadas em mãos, uma segunda requisição é feita para a `Weather Forecast API` para buscar a temperatura atual (`temperature_2m`) e o código de condição climática (`weather_code`).
3.  **Tratamento de Dados:** Os códigos climáticos (WMO) são traduzidos e exibidos de forma amigável com emojis personalizados.

---

## 📁 Estrutura de Arquivos

Para rodar o projeto localmente, certifique-se de manter os arquivos organizados com os seguintes nomes de referência:

```text
├── index.html      # Estrutura da página
├── main.css        # Estilização e animações visuais (Glassmorphism)
└── pros.js         # Lógica JavaScript e integração com as APIs