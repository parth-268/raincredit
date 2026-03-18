export const ENGINE_KEY = "raincredit_engine";

export const getEngine = () => {
  const stored = localStorage.getItem(ENGINE_KEY);
  if (stored) return JSON.parse(stored);

  return {
    litres: 48200,
    credits: 482,
    rate: 4,
    value: 1928,
  };
};

export const updateEngine = (engine: any) => {
  localStorage.setItem(ENGINE_KEY, JSON.stringify(engine));
};
