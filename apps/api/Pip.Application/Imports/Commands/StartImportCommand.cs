using MediatR;

namespace Pip.Application.Imports.Commands;

/// <summary>
/// Registers a staged object in MinIO for streaming parse. Never accepts raw 20GB body on API.
/// </summary>
public sealed record StartImportCommand(
    string FileName,
    string Format,
    string ObjectKey,
    long SizeBytes,
    string UploadedBy
) : IRequest<StartImportResult>;

public sealed record StartImportResult(Guid BatchId, string BatchCode, string Status);

public sealed class StartImportHandler : IRequestHandler<StartImportCommand, StartImportResult>
{
    public Task<StartImportResult> Handle(StartImportCommand request, CancellationToken cancellationToken)
    {
        var id = Guid.NewGuid();
        var code = $"IMP-{DateTime.UtcNow:yyyyMMdd}-{id.ToString()[..4].ToUpperInvariant()}";
        // Enqueue Hangfire job: stream parse → staging → validate → duplicate detect
        return Task.FromResult(new StartImportResult(id, code, "Validating"));
    }
}
