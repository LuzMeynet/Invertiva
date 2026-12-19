export const CATALOGO = [
  { ticker: 'GGAL', nombre: 'Grupo Financiero Galicia', tipo: 'ACCION' },
  { ticker: 'YPFD', nombre: 'YPF', tipo: 'ACCION' },
  { ticker: 'PAMP', nombre: 'Pampa Energía', tipo: 'ACCION' },
  { ticker: 'TXAR', nombre: 'Ternium Argentina', tipo: 'ACCION' },
  { ticker: 'BMA', nombre: 'Banco Macro', tipo: 'ACCION' },
  { ticker: 'AAPL', nombre: 'Apple (CEDEAR)', tipo: 'CEDEAR' },
  { ticker: 'MELI', nombre: 'MercadoLibre (CEDEAR)', tipo: 'CEDEAR' },
  { ticker: 'KO', nombre: 'Coca-Cola (CEDEAR)', tipo: 'CEDEAR' },
  { ticker: 'AL30', nombre: 'Bono Argentina 2030', tipo: 'BONO' },
  { ticker: 'GD30', nombre: 'Bono Global 2030', tipo: 'BONO' },
] as const;

export const TICKERS = CATALOGO.map((c) => c.ticker);

export function buscarEnCatalogo(ticker: string) {
  return CATALOGO.find((c) => c.ticker === ticker);
}