const KEY = "cinephile_favorites";

export const getFavorites = () => {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || [];
  } catch {
    return [];
  }
};

export const isFavorite = (id) => getFavorites().some((f) => f.id === id);

export const toggleFavorite = (movie) => {
  const favs = getFavorites();
  const exists = favs.some((f) => f.id === movie.id);
  const updated = exists
    ? favs.filter((f) => f.id !== movie.id)
    : [movie, ...favs];

  localStorage.setItem(KEY, JSON.stringify(updated));
  return updated;
};
