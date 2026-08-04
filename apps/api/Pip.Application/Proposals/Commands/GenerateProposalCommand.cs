using MediatR;

namespace Pip.Application.Proposals.Commands;

public sealed record GenerateProposalCommand(
    string Title,
    string TemplateId,
    string Branding,
    IReadOnlyList<Guid> PropertyIds,
    bool Pdf,
    bool Pptx,
    bool Xlsx,
    bool Email,
    string RequestedBy
) : IRequest<GenerateProposalResult>;

public sealed record GenerateProposalResult(Guid ProposalId, string ProposalCode, string Status);

public sealed class GenerateProposalHandler : IRequestHandler<GenerateProposalCommand, GenerateProposalResult>
{
    public Task<GenerateProposalResult> Handle(GenerateProposalCommand request, CancellationToken cancellationToken)
    {
        var id = Guid.NewGuid();
        var code = $"PRP-{DateTime.UtcNow:yyyy}-{id.ToString()[..4].ToUpperInvariant()}";
        // Hangfire: render PDF/PPTX → MinIO → optional email with tracking
        return Task.FromResult(new GenerateProposalResult(id, code, "Queued"));
    }
}
