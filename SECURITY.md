# Security policy

## Reporting a vulnerability

Please report security problems privately through GitHub: open the repository's
**Security** tab and choose **Report a vulnerability**. Don't open a public issue.

You'll get a reply within a week. Fixes ship as a new package version, and the
advisory is published once a fixed version is available.

## Scope

Silica UI is UI only: it has no Apex, makes no outside calls and doesn't read or
write Salesforce data. Relevant reports are things like script or style injection
through component attributes, or ways a component could reach outside its own
template.
