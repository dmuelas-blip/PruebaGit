export const fetchData = async <T>(url: string): Promise<T | null> => {
  try {
    const response = await fetch(url);
    const data = await response.json();
    return data as T;
  } catch (error) {
    console.error('Error al obtener datos:', error);
    return null;
  }
};
