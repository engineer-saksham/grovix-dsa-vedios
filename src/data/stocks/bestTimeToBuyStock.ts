export interface DayPrice {
  day: string;
  shortDay: string;
  price: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: string;
  dateStr: string;
}

export const STOCK_DATA = {
  company: "NOVA Technologies",
  ticker: "NOVA",
  exchange: "NSE",
  timeframe: "1D · 6-Day Historical Window",
  currency: "₹",
  prices: [7, 1, 5, 3, 6, 4],
  days: [
    {
      day: "Monday",
      shortDay: "MON",
      price: 7,
      open: 6.8,
      high: 7.2,
      low: 6.5,
      close: 7.0,
      volume: "1.42M",
      dateStr: "OCT 14",
    },
    {
      day: "Tuesday",
      shortDay: "TUE",
      price: 1,
      open: 5.5,
      high: 5.5,
      low: 0.95,
      close: 1.0,
      volume: "3.85M",
      dateStr: "OCT 15",
    },
    {
      day: "Wednesday",
      shortDay: "WED",
      price: 5,
      open: 1.2,
      high: 5.2,
      low: 1.1,
      close: 5.0,
      volume: "2.10M",
      dateStr: "OCT 16",
    },
    {
      day: "Thursday",
      shortDay: "THU",
      price: 3,
      open: 4.8,
      high: 4.9,
      low: 2.8,
      close: 3.0,
      volume: "1.65M",
      dateStr: "OCT 17",
    },
    {
      day: "Friday",
      shortDay: "FRI",
      price: 6,
      open: 3.2,
      high: 6.3,
      low: 3.1,
      close: 6.0,
      volume: "4.15M",
      dateStr: "OCT 18",
    },
    {
      day: "Saturday",
      shortDay: "SAT",
      price: 4,
      open: 5.8,
      high: 6.0,
      low: 3.9,
      close: 4.0,
      volume: "0.95M",
      dateStr: "OCT 19",
    },
  ] as DayPrice[],
  optimalTrade: {
    buyIndex: 1, // Tuesday
    buyDay: "Tuesday",
    buyPrice: 1,
    sellIndex: 4, // Friday
    sellDay: "Friday",
    sellPrice: 6,
    profit: 5,
    returnPercent: "+500%",
  },
  brand: {
    name: "GROVIX INFOTECH",
    url: "GROVIX.TECH",
    tagline: "Think. Code. Master.",
  },
};

