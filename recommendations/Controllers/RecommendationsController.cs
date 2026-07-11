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

        var genreIdSet = new HashSet<int>();
        foreach (var item in watchlist.Take(3))
        {
            var genres = await _tmdbService.GetGenreIdsForMovieAsync(item.TmdbId);
            foreach (var g in genres) genreIdSet.Add(g);
        }

        var recommendations = await _tmdbService.DiscoverByGenresAsync(genreIdSet.ToList());

        var watchlistIds = watchlist.Select(w => w.TmdbId).ToHashSet();
        var filtered = recommendations.Where(m => !watchlistIds.Contains(m.Id)).Take(20).ToList();

        return Ok(new { results = filtered });
    }
}