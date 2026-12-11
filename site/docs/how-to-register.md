# How to register a convention

Registration is open to anyone. There is no affiliation requirement.
The full process is documented in [submissions/README.md](../../submissions/README.md),
which is the authoritative guide for submitters. This page provides context
and background.

## When to register

Register a convention when:

- You have a convention that implements some functionality of general use
- You have a specification document that is publicly accessible
- You have a JSON schema for the convention's metadata
- At least one implementation exists or is in active development
- You want the convention to be discoverable by others.

You do not need to wait until the convention is stable. Conventions at
`proposed` maturity are welcome — the registry records the maturity level
and the community review process provides feedback.

## The review process

A new submission opens a 14-day community review period. During this time
anyone can comment on the GitHub PR. The CDG reviews the submission and any
comments made on the PR and then either merges it (accepted) or closes it
with a reason (rejected).

When comments require a significant change in the convention, the review
period may be extended.

Rejections are typically for technical reasons such as an inaccessible spec
URL or a malformed JSON entry, not for design disagreements.

## Versioning

A convention is identified by its UUID, which is assigned by you as the 
convention author and never changes. A new UUID is for a new convention only.

Versioning is optional, as in the
[zarr-conventions specification](https://github.com/zarr-conventions/zarr-conventions-spec).
A versioned convention carries its version in the schema URL (for example
`.../v1/schema.json`), and the registry records each released version in the
`versions` array of the convention's entry: a `version` label with the
`schema_url` and `spec_url` of that version. A submission carries one version,
which becomes the first entry. Any further version, including a new major
version that breaks compatibility, is added to the existing entry by a
modification PR. Existing entries in `versions` are never changed or removed.
The `schema_url` of every version is unique in the registry and should be a
permanent reference (a release tag or commit), not a moving branch.

A version is referred to as `{uuid}_{version}`; the UUID alone refers to the
convention, in any version. The registry resolves a `schema_url` found in a
dataset to its UUID and version. Version labels must not contain underscores.

An unversioned convention has a single entry in `versions`, without a
`version` label. If an unversioned convention changes incompatibly, register
the new one as a new convention with a new UUID, as the specification advises.

Versioning is required for a convention to reach Candidate maturity level. A
Stable maturity level requires a version of at least "v1.0.0".

## Superseding a convention

If your convention replaces an existing registered convention, add a
`supersedes` field containing the UUID of the convention being replaced.
This exempts your submission from the namespace uniqueness check and
signals that the older convention should eventually be deprecated.

The older convention is not automatically deprecated — that requires a
separate modification PR setting its `maturity` to `deprecated`.

The new convention may inherit the maturity level of the superseded
convention if evidence is presented that the new convention has been
implemented or that efforts to do so are close to publication. Otherwise
the new convention will be subject to the same maturity process as other
submitted conventions.

## Modifying an existing registration

Minor updates — maintainer changes, new implementations, tag adjustments,
DOI additions, new versions — are handled by a modification PR
directly against the file in `registry/`. These go through a lighter review:
automated checks only, auto-merge after 7 days with no objection or
immediately on CDG approval.

Material changes — name, namespace, description, or composition
relationships — require a new convention entry. A convention that is really
a different convention needs its own UUID.
