using Microsoft.AspNetCore.Mvc;

namespace Pip.Api.Controllers;

[ApiController]
[Route("api/v1/[controller]")]
public sealed class PropertiesController : ControllerBase
{
    /// <summary>Server-side filtered property search. Never returns unbounded sets.</summary>
    [HttpGet]
    public ActionResult<object> Search(
        [FromQuery] string? city,
        [FromQuery] string? microMarket,
        [FromQuery] string? grade,
        [FromQuery] decimal? maxRentPsf,
        [FromQuery] int page = 1,
        [FromQuery] int pageSize = 50)
    {
        pageSize = Math.Clamp(pageSize, 1, 200);
        return Ok(new
        {
            items = Array.Empty<object>(),
            total = 0,
            page,
            pageSize,
            note = "Wire MediatR SearchPropertiesQuery + ES hydrate in Phase 1"
        });
    }
}

[ApiController]
[Route("api/v1/[controller]")]
public sealed class ImportsController : ControllerBase
{
    [HttpPost("start")]
    public ActionResult<object> Start([FromBody] StartImportRequest body)
    {
        return Accepted(new
        {
            batchId = Guid.NewGuid(),
            status = "Validating",
            message = "Streaming import job accepted. Progress via SignalR hub /hubs/imports."
        });
    }

    public sealed record StartImportRequest(string FileName, string Format, string ObjectKey, long SizeBytes);
}

[ApiController]
[Route("api/v1/[controller]")]
public sealed class ProposalsController : ControllerBase
{
    [HttpPost("generate")]
    public ActionResult<object> Generate([FromBody] GenerateRequest body)
    {
        return Accepted(new
        {
            proposalId = Guid.NewGuid(),
            status = "Queued",
            formats = new { body.Pdf, body.Pptx, body.Xlsx, body.Email }
        });
    }

    public sealed record GenerateRequest(
        string Title,
        string TemplateId,
        string Branding,
        Guid[] PropertyIds,
        bool Pdf,
        bool Pptx,
        bool Xlsx,
        bool Email);
}

[ApiController]
[Route("api/v1/[controller]")]
public sealed class AuditController : ControllerBase
{
    [HttpPost]
    public IActionResult Ingest([FromBody] AuditIngest body)
    {
        // INSERT-only into audit_events; never update/delete
        return Accepted();
    }

    public sealed record AuditIngest(
        string ActorEmail,
        string Action,
        string ResourceType,
        string? ResourceId,
        int RiskScore,
        string? Detail);
}
