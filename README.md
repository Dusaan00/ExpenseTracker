# Expense Tracker

Jednoduchá aplikace vytvořená v Reactu, která sleduje
příjmy a výdaje pomocí jednoduchého uživatelského rozhraní.
Aplikace kontroluje, aby zůstatek nikdy nebyl menší než 0, ukládá provedené transakce v prohlížeči a poskytuje jednoduchý přehled provedených transakcí.

## Funkce

- Přidávání příjmů a výdajů
- Validace zadaných částek
- Povinný popis u výběrů
- Kontrola záporného zůstatku
- Blokace smazání příjmu, pokud by tím vznikl záporný zůstatek
- Ukládání transakcí do `localStorage`
- Zobrazení celkového zůstatku, příjmů a výdajů
- Zobrazení aktuálního datum
- Responzivní UI

## Použité technologie

- React
- JavaScript
- CSS
- Vite
- localStorage

## Spuštění projektu

### Požadavky na spuštění programu

- Node.js
- npm

### Instalace

```bash
npm install
```

### Lokální spuštění

```bash
npm start
```

### Produkční build

```bash
npm run build
```

## Struktura projektu

```text
public/
  favicon.svg
  manifest.json
src/
  components/
    App.js
    Balance.js
    FormAddTransaction.js
    History.js
    Overview.js
  index.js
  styles.css
index.html
vite.config.js
```
