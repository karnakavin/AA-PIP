namespace Pip.Domain.Properties;

public sealed class Property
{
    public Guid Id { get; set; }
    public string PropertyCode { get; set; } = string.Empty;
    public string BuildingName { get; set; } = string.Empty;
    public string? PropertyName { get; set; }
    public string City { get; set; } = string.Empty;
    public string? MicroMarket { get; set; }
    public string PropertyType { get; set; } = string.Empty;
    public string? BuildingGrade { get; set; }
    public decimal? RentPsf { get; set; }
    public decimal? AvailableAreaSqft { get; set; }
    public string Status { get; set; } = "Available";
    public int Version { get; set; } = 1;
}

public sealed class AuditEvent
{
    public Guid Id { get; set; }
    public DateTimeOffset OccurredAt { get; set; }
    public string ActorEmail { get; set; } = string.Empty;
    public string Action { get; set; } = string.Empty;
    public string ResourceType { get; set; } = string.Empty;
    public string? ResourceId { get; set; }
    public string? Ip { get; set; }
    public int RiskScore { get; set; }
    public string? Detail { get; set; }
}
