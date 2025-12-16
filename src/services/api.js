const API_KEY = "d088bc3252087508808c0ff78b20f9a6";
const BASE_URL = "https://api.themoviedb.org/3/";

function buildURL(endPoint) {
  if (endPoint !== "popular") {
    return (
      BASE_URL +
      "search/movie" +
      "?api_key=" +
      API_KEY +
      "&query=" +
      encodeURIComponent(endPoint)
    );
  }
  let url = BASE_URL + "movie/popular" + "?api_key=" + API_KEY;
  // queryParams.forEach(param =>{
  //     url += `&${param.key}=${param.value}`;
  // });
  return url;
}
export const getMovies = async (query = "popular") => {
  const url = buildURL(query);
  console.log("Fetching movies from URL:", url); // Debugging line

  const response = await fetch(url);
  const data = await response.json();
  return data.results;
};
