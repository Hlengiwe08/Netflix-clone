using Microsoft.Extensions.Options;
using MongoDB.Bson;
using MongoDB.Driver;
using RecommendationService.Models;

namespace RecommendationService.Services;

public class MongoDbService
{
    private readonly IMongoCollection<WatchlistItem> _watchlistCollection;

    public MongoDbService(IOptions<MongoSettings> settings)
    {
        var client = new MongoClient(settings.Value.ConnectionString);
        var database = client.GetDatabase(settings.Value.DatabaseName);
        _watchlistCollection = database.GetCollection<WatchlistItem>("watchlists");
    }

    public async Task<List<WatchlistItem>> GetWatchlistByProfileIdAsync(string profileId)
    {
        if (!ObjectId.TryParse(profileId, out var objectId))
        {
            return new List<WatchlistItem>();
        }

        var filter = Builders<WatchlistItem>.Filter.Eq(w => w.ProfileId, objectId);
        return await _watchlistCollection.Find(filter).ToListAsync();
    }
}