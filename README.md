# seecorona

a single page app that shows a red heatmap of covid 19 effects around the world

made with javascript, css and html in 2021

## live

https://rick21-bit.github.io/2021-seecorona/

## how it works

- fetches data from disease.sh api
- if fetch fails it uses a small local fallback dataset
- shows a leaflet map with red heat circles
- circle size and opacity depend on case count

## files

- `src/api.js` - fetches covid data
- `src/fallback.js` - static data if api fails
- `src/map.js` - leaflet map and circles
- `src/app.js` - starts the app

## what i learned

- fetching external api
- leaflet maps
- drawing circles on map
- handling errors with fallback
