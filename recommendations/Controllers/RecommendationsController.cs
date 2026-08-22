using Microsoft.AspNetCore.Mvc;
using RecommendationService.Services;

namespace RecommendationService.Controllers;

[ApiController]
[Route("api/[controller]")]
public class RecommendationsController : ControllerBase
{
    private readonly MongoDbService _mongoDbService;
    private readonly TmdbService _tmdbService;

    public RecommendationsController(MongoDbService mongoDbService, TmdbService tmdbService)
    {
        _mongoDbService = mongoDbService;
        _tmdbService = tmdbService;
    }

    [HttpGet("{profileId}")]
    public async Task<IActionResult> GetRecommendations(string profileId)
    {
        var watchlist = await _mongoDbService.GetWatchlistByProfileIdAsync(profileId);

        if (watchlist.Count == 0)
        {
            return Ok(new { message = "No watchlist items found. Add movies to get recommendations.", results = new List<TmdbMovie>() });
        }

        var movieGenreIds = new HashSet<int>();
        var tvGenreIds = new HashSet<int>();

        foreach (var item in watchlist.Take(5))
        {
            if (item.MediaType == "tv")
            {
                var genres = await _tmdbService.GetTVGenreIdsAsync(item.TmdbId);
                foreach (var g in genres) tvGenreIds.Add(g);
            }
            else
            {
                var genres = await _tmdbService.GetGenreIdsForMovieAsync(item.TmdbId);
                foreach (var g in genres) movieGenreIds.Add(g);
            }
        }

        var movieRecs = movieGenreIds.Count > 0
            ? await _tmdbService.DiscoverByGenresAsync(movieGenreIds.ToList())
            : new List<TmdbMovie>();

        var tvRecs = tvGenreIds.Count > 0
            ? await _tmdbService.DiscoverTVByGenresAsync(tvGenreIds.ToList())
            : new List<TmdbMovie>();

        var watchlistIds = watchlist.Select(w => w.TmdbId).ToHashSet();

        var combined = movieRecs.Concat(tvRecs)
            .Where(m => !watchlistIds.Contains(m.Id))
            .Take(20)
            .ToList();

        return Ok(new { results = combined });
    }
}