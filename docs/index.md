# Zarr Conventions Registry

The Zarr Conventions Registry is a community-maintained index of conventions
for Zarr arrays and groups. It provides data producers and consumers with a
stable, searchable, citable reference for available conventions, governed by
the [ZEP0011](https://zarr.dev/zeps/active/ZEP0011.html) framework.

## What is a Zarr convention?

A Zarr convention is a specification that defines how metadata attributes are
used in a Zarr store to encode information beyond what the Zarr format itself
specifies. Conventions may define data properties, units of measure, coordinate
systems, domain vocabularies, provenance, use suggestions or limitations, or
any other metadata structure that a community of practice agrees to follow.

A convention is identified by a UUID, assigned by its author, and by the schema
URL and specification URL of each of its versions. A Zarr array or group declares
which conventions it follows using the `zarr_conventions` attribute, which contains
one or more convention identifiers.

## Registry structure

The registry has three sections:

**[Registered](https://pvanlaake.github.io/zarr-conventions-registry/index.html)**
— conventions that have completed the community review process and are
accepted into the registry. Registration is a stable reference, not a quality
certificate (see [Status of the registry](#status-of-the-registry)).

**[Staged](https://pvanlaake.github.io/zarr-conventions-registry/staged.html)**
— conventions currently under community review. The review period is 14 days
from submission. Anyone can comment on a staged submission via its GitHub PR.

**[Deprecated](https://pvanlaake.github.io/zarr-conventions-registry/deprecated.html)**
— conventions that are no longer recommended but remain permanently in the
registry to support existing datasets. Deprecated conventions include a
reference to their successor where one exists.

## Governance

The registry is an Affiliated Software Project under ZEP0011. Registration
decisions are made by the registry CDG (Core Development Group) following a
community review period. The registry is a discovery tool, not a gatekeeper:
conventions are accepted if they are technically sound, complete and abiding
by Zarr standards and governance.

Convention specifications and schemas may use any JSON Schema draft version.
The registry itself validates entry format only, not the conventions' own schemas.

## Status of the registry

**Voluntary.** Registration is optional. A convention does not need to be
registered to be used: a convention that is declared in the `zarr_conventions`
attribute with its UUID, schema URL or specification URL is valid with or
without an entry here, and tools should not require registration. The registry
exists to make conventions easier to find, to cite and to compose, and to give
each convention a persistent identity and record.

**Not an endorsement.** Registration means that a submission is well-formed,
complete, and has been open to community comment. It does not mean that the
Zarr project, the Zarr Steering Council, the registry's maintainers or the
review participants have endorsed, certified or validated the convention, tested its
schema or its implementations, or judged it fit for any purpose. The registry
does not review the technical merit, correctness, security, licensing or
legal compliance of conventions. Maturity levels record the stage that the
convention's maintainers have claimed and that was accepted at review; they are
not guarantees of quality or stability. A convention in the registry is not part of the Zarr
specification and does not become a standard because it is registered.

**No warranty.** The registry and its contents are provided "as is", without
warranty of any kind, express or implied, including accuracy, completeness,
availability and fitness for a particular purpose. Entries may be incomplete or
out of date, and the schemas and specifications that they link to are hosted by
third parties and may change or disappear. Neither the Zarr project nor the
registry's maintainers accept liability for any loss or damage arising from the
use of the registry or of any convention listed in it. Users decide for
themselves whether a convention is suitable and should review a schema and
specification before relying on them, as they would with any third-party
dependency. Tools should treat the content behind a schema URL as untrusted input.

**Convention developers remain responsible.** The authors and maintainers of
a convention are responsible for its content, correctness, licensing,
documentation, versioning, maintenance and support, and for the accuracy of
their registry entry, including keeping their maintainer details current. By
submitting a convention they confirm that they are entitled to do so, and that
the information in the entry may be published, including the maintainer
details that it contains. Every convention remains subject to its own licence
and terms, which are independent of the registry. Registry maintainers may
correct factual errors in an entry and may mark a convention as deprecated;
entries are not removed.

**Other mechanisms.** The registry does not claim to be the only way to
publish or discover conventions, and has no monopoly on them. A community of
practice, such as a scientific domain or an organisation, may establish its own
registry or catalogue. Such a domain registry may link to this registry, or
reference conventions by UUID, or remain entirely separate, as its community prefers. Because a
convention's identity is its author-assigned UUID and not a registry entry, a convention
can appear in several registries without conflict.

**Availability and changes.** The registry is a volunteer effort that is
hosted on GitHub, with no guaranteed level of service. Its processes, schema
and policies may change as the Zarr conventions framework evolves; such changes
will be made in the open. To report an error in an entry, suggest a change to the registry
itself, or raise a concern about a registered convention, open an issue in the
registry's GitHub repository.

## Persistence

Conventions registered at Stable maturity are required to have a DOI from any
recognised repository (Zenodo, Figshare, OSF, or institutional equivalent),
providing a stable, platform-independent reference that will remain resolvable
independently of GitHub.

The machine-readable catalog is available at:
[catalog.json](https://pvanlaake.github.io/zarr-conventions-registry/catalog.json)
