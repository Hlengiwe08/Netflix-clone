using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;

namespace RecommendationService.Models;

[BsonIgnoreExtraElements]
public class WatchlistItem
{
    [BsonId]
    public ObjectId Id { get; set; }

    [BsonElement("userId")]
    public ObjectId UserId { get; set; }

    [BsonElement("profileId")]
    public ObjectId ProfileId { get; set; }

    [BsonElement("tmdbId")]
    public int TmdbId { get; set; }

    [BsonElement("title")]
    public string Title { get; set; } = string.Empty;

    [BsonElement("posterPath")]
    public string? PosterPath { get; set; }

    [BsonElement("mediaType")]
    public string MediaType { get; set; } = "movie";
}