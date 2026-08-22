using System.Text.Json;
using Microsoft.Extensions.Options;
using RecommendationService.Models;

namespace RecommendationService.Services;

public class TmdbMovie
{
    public int Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string? Overview { get; set; }
    public string? PosterPath { get; set; }
    public string? BackdropPath { get; set; }
    public double VoteAverage { get; set; }
    public List<int> GenreIds { get; set; } = new();
}

public class TmdbService
{
    private readonly HttpClient _httpClient;
    private readonly string _apiKey;

    public TmdbService(HttpClient httpClient, IOptions<TmdbSettings> settings)
    {
        _httpClient = httpClient;
        _httpClient.BaseAddress = new Uri("https://api.themoviedb.org/3/");
        _apiKey = settings.Value.ApiKey;
    }

    public async Task<List<int>> GetGenreIdsForMovieAsync(int tmdbId)
    {
        var response = await _httpClient.GetAsync($"movie/{tmdbId}?api_key={_apiKey}");
        if (!response.IsSuccessStatusCode) return new List<int>();

        var json = await response.Content.ReadAsStringAsync();
        using var doc = JsonDocument.Parse(json);

        var genreIds = new List<int>();
        if (doc.RootElement.TryGetProperty("genres", out var genresElement))
        {
            foreach (var genre in genresElement.EnumerateArray())
            {
                genreIds.Add(genre.GetProperty("id").GetInt32());
            }
        }
        return genreIds;
    }

    public async Task<List<TmdbMovie>> DiscoverByGenresAsync(List<int> genreIds)
    {
        if (genreIds.Count == 0) return new List<TmdbMovie>();

        var genreParam = string.Join(",", genreIds);
        var response = await _httpClient.GetAsync(
            $"discover/movie?api_key={_apiKey}&with_genres={genreParam}&sort_by=popularity.desc"
        );

        if (!response.IsSuccessStatusCode) return new List<TmdbMovie>();

        var json = await response.Content.ReadAsStringAsync();
        using var doc = JsonDocument.Parse(json);

        var movies = new List<TmdbMovie>();
        if (doc.RootElement.TryGetProperty("results", out var resultsElement))
        {
            foreach (var item in resultsElement.EnumerateArray())
            {
                movies.Add(new TmdbMovie
                {
                    Id = item.GetProperty("id").GetInt32(),
                    Title = item.GetProperty("title").GetString() ?? "",
                    Overview = item.TryGetProperty("overview", out var ov) ? ov.GetString() : null,
                    PosterPath = item.TryGetProperty("poster_path", out var pp) ? pp.GetString() : null,
                    BackdropPath = item.TryGetProperty("backdrop_path", out var bp) ? bp.GetString() : null,
                    VoteAverage = item.TryGetProperty("vote_average", out var va) ? va.GetDouble() : 0,
                });
            }
        }
        return movies;
    }

    public async Task<List<int>> GetTVGenreIdsAsync(int tmdbId)
    {
        var response = await _httpClient.GetAsync($"tv/{tmdbId}?api_key={_apiKey}");
        if (!response.IsSuccessStatusCode) return new List<int>();

        var json = await response.Content.ReadAsStringAsync();
        using var doc = JsonDocument.Parse(json);

        var genreIds = new List<int>();
        if (doc.RootElement.TryGetProperty("genres", out var genresElement))
        {
            foreach (var genre in genresElement.EnumerateArray())
            {
                genreIds.Add(genre.GetProperty("id").GetInt32());
            }
        }
        return genreIds;
    }

    public async Task<List<TmdbMovie>> DiscoverTVByGenresAsync(List<int> genreIds)
    {
        if (genreIds.Count == 0) return new List<TmdbMovie>();

        var genreParam = string.Join(",", genreIds);
        var response = await _httpClient.GetAsync(
            $"discover/tv?api_key={_apiKey}&with_genres={genreParam}&sort_by=popularity.desc"
        );

        if (!response.IsSuccessStatusCode) return new List<TmdbMovie>();

        var json = await response.Content.ReadAsStringAsync();
        using var doc = JsonDocument.Parse(json);

        var shows = new List<TmdbMovie>();
        if (doc.RootElement.TryGetProperty("results", out var resultsElement))
        {
            foreach (var item in resultsElement.EnumerateArray())
            {
                shows.Add(new TmdbMovie
                {
                    Id = item.GetProperty("id").GetInt32(),
                    Title = item.TryGetProperty("name", out var nm) ? nm.GetString() ?? "" : "",
                    Overview = item.TryGetProperty("overview", out var ov) ? ov.GetString() : null,
                    PosterPath = item.TryGetProperty("poster_path", out var pp) ? pp.GetString() : null,
                    BackdropPath = item.TryGetProperty("backdrop_path", out var bp) ? bp.GetString() : null,
                    VoteAverage = item.TryGetProperty("vote_average", out var va) ? va.GetDouble() : 0,
                });
            }
        }
        return shows;
    }
}