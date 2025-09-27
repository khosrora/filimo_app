export const filimo_config = {
  BASE_URL: `https://www.filimo.com/api/fa/v1`,
};

export const urlMovies = `${filimo_config.BASE_URL}/movie/movie/loadmore/tagid/2001416/more_type/infinity/show_serial_parent/1/perpage/40/page/1`;
export const urlSearchMovies = `${filimo_config.BASE_URL}/movie/movie/list/tagid/1000300/text`;
export const urlSearchMoviesSpecial = `${filimo_config.BASE_URL}/movie/movie/loadmore/tagid/12097123/more_type/infinity/show_serial_parent/1/perpage/20/page/1`;
export const urlSearchMoviesLatest = `${filimo_config.BASE_URL}/movie/movie/loadmore/tagid/10291687/more_type/infinity/show_serial_parent/1/perpage/20/page/1`;
export const urlMovieWithId = `${filimo_config.BASE_URL}/movie/movie/one/uid`;

export const fetchMovies = async ({ url }: { url: string }) => {
  const response = await fetch(url, { method: "GET" });
  if (!response.ok) {
    // @ts-ignore
    throw new Error("Faild to fetch movie", response.statusText);
  }
  const data = await response.json();
  return data.included;
};

export const fetchMoviesWithSearch = async ({
  url,
  searchField,
}: {
  url: string;
  searchField: string;
}) => {
  const response = await fetch(`${url}/${searchField}`, { method: "GET" });
  if (!response.ok) {
    // @ts-ignore
    throw new Error("Faild to fetch movie", response.statusText);
  }
  const data = await response.json();
  return data.included;
};

export const fetchMoviesSpecial = async ({
  url,
  searchField,
}: {
  url: string;
  searchField: string;
}) => {
  const response = await fetch(`${url}/${searchField}`, { method: "GET" });
  if (!response.ok) {
    // @ts-ignore
    throw new Error("Faild to fetch movie", response.statusText);
  }
  const data = await response.json();
  return data.included;
};

export const fetchWithID = async ({ url, id }: { url: string; id: string }) => {
  try {
    const response = await fetch(`${url}/${id}`, { method: "GET" });
    if (!response.ok) {
      // @ts-ignore
      throw new Error("Faild to fetch movie", response.statusText);
    }
    const data = await response.json();
    return data.data.attributes;
  } catch (error) {
    console.log(error);
  }
};
