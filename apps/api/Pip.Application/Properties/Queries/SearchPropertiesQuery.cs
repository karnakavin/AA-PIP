using MediatR;
using Pip.Domain.Properties;

namespace Pip.Application.Properties.Queries;

public sealed record SearchPropertiesQuery(
    string? City,
    string? MicroMarket,
    string? Grade,
    decimal? MaxRentPsf,
    string? Status,
    int Page = 1,
    int PageSize = 50
) : IRequest<PagedResult<Property>>;

public sealed record PagedResult<T>(IReadOnlyList<T> Items, long Total, int Page, int PageSize);

public sealed class SearchPropertiesHandler : IRequestHandler<SearchPropertiesQuery, PagedResult<Property>>
{
    // Infrastructure repository injected in full implementation
    public Task<PagedResult<Property>> Handle(SearchPropertiesQuery request, CancellationToken cancellationToken)
    {
        // Placeholder — EF Core + PostGIS + ES hydration in Phase 1
        return Task.FromResult(new PagedResult<Property>(Array.Empty<Property>(), 0, request.Page, request.PageSize));
    }
}
