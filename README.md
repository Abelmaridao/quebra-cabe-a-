# 🧠 Cabeça Louca

Jogo de quebra-cabeças com 200 níveis (10 fases × 20), offline, em português.

## Ficheiros
- `index.html` – interface e jogo
- `levels.js` – gerador dos 200 níveis, validação, pontuação, moedas, conquistas
- `test.js` – testes automáticos (`node test.js`)
- `icon.svg` – ícone do jogo

## Enviar para o GitHub
Envia **todos** os ficheiros para a raiz do repositório (o `index.html` e o `levels.js` têm de estar na mesma pasta).

## Gerar o APK
**Opção A – rápida (PWABuilder):** ativa o GitHub Pages (Settings → Pages), abre https://www.pwabuilder.com, cola o endereço da página e escolhe *Android*.

**Opção B – Capacitor (Android Studio):**
```
npm init -y && npm i @capacitor/core @capacitor/cli @capacitor/android
mkdir www && cp index.html levels.js icon.svg www/
npx cap init "Cabeça Louca" com.cabecalouca.jogo --web-dir=www
npx cap add android && npx cap sync
npx cap open android   # Build > Build APK(s)
```
Em `AndroidManifest.xml`, define `android:screenOrientation="portrait"`.

## Testes
`node test.js` verifica: 200 níveis, 10 fases, 12 categorias, respostas recalculadas de forma independente, pistas, desafios não repetidos, moedas, conquistas, desbloqueio, guardar progresso e desafio diário.
