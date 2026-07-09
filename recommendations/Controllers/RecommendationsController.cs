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

    [HttpGet("{userId}")]
    public async Task<IActionResult> GetRecommendations(string userId)
    {
        var watchlist = await _mongoDbService.GetWatchlistByUserIdAsync(userId);

        if (watchlist.Count == 0)
        {
            return Ok(new { message = "No watchlist items found. Add movies to get recommendations.", results = new List<TmdbMovie>() });
        }

        // Gather genre IDs from all watchlist movies (take up to 3 movies to keep it fast)
        var genreIdSet = new HashSet<int>();
        foreach (var item in watchlist.Take(3))
        {
            var genres = await _tmdbService.GetGenreIdsForMovieAsync(item.TmdbId);
            foreach (var g in genres) genreIdSet.Add(g);
        }

        var recommendations = await _tmdbService.DiscoverByGenresAsync(genreIdSet.ToList());

        // Exclude movies already in the watchlist
        var watchlistIds = watchlist.Select(w => w.TmdbId).ToHashSet();
        var filtered = recommendations.Where(m => !watchlistIds.Contains(m.Id)).Take(20).ToList();

        return Ok(new { results = filtered });
    }
}