## Convention registration — PR checklist

Select the type of PR by deleting the sections that do not apply.

---

## 🆕 New convention submission

**Convention name:**
**Namespace key:**
**Spec URL:**

### Checklist

- [ ] I have generated a UUID and used it as both the filename and the `uuid` field
- [ ] The file is in `submissions/` and named `{uuid}.json`
- [ ] The file validates against `schema/convention.schema.json`
- [ ] The `spec_url` and `schema_url` of every entry in `versions` point to publicly accessible, permanent URLs (a release tag or commit)
- [ ] `namespace.key` does not conflict with any existing registered convention
- [ ] I have not set `registered` or `status_changed` (these are set by the CDG on merge)
- [ ] I have read the [registration guidelines](../submissions/README.md)

### Evidence of readiness

_Describe the current state of the convention: its purpose, potential or actual
implementations, datasets using it, community discussion, or other signals that it is
ready for submission and review._

### Relationship to existing conventions

_Does this convention compose with, extend, or supersede any existing registered conventions?
If it supersedes an existing convention, include the UUID in the `supersedes` field._

---

## ✏️ Modification to existing registration

**Convention name:**
**UUID:**
**Fields being modified:**

### Checklist

- [ ] Only permitted fields are modified: `maintainers`, `tags`, `implementations`, `doi`, `versions` (append only), `maturity`, `supersedes`
- [ ] If modifying `maintainers`, at least one maintainer remains
- [ ] If modifying `versions`, existing entries are unchanged and the new `schema_url` is not used by another convention
- [ ] The file still validates against `schema/convention.schema.json`

### Reason for modification

_Briefly explain what is being changed and why._

---

## 🗑️ Deprecation request

**Convention name:**
**UUID:**
**Successor convention UUID (if any):**

### Checklist

- [ ] `maturity` is set to `deprecated`
- [ ] If a successor exists, `supersedes` is set on the successor entry (not this one)
- [ ] The reason for deprecation is documented below

### Reason for deprecation

_Explain why this convention is being deprecated and what data producers using it should do._
