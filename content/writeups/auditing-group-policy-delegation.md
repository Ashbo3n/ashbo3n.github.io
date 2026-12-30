---
id: "6"
title: "Auditing Group Policy Delegation"
category: "ACTIVE DIRECTORY"
tags: ["active-directory"]
summary: "GPO links, delegation entries, security filtering and resultant policy."
language: "powershell"
order: 6
---

A Group Policy review should account for where a GPO is linked, which principals can read or apply it, who can modify it and whether the target computer actually receives the policy.

## Scope and context

List the GPOs in scope, their links, the linked OUs and the computer or user populations that should receive them. Record security and WMI filters as separate constraints.

## Technical walkthrough

Review GPO delegation and distinguish read, apply, edit and delete permissions. Then inspect the GPO link order and inheritance at the destination OU. A permission on the GPO object is not the same as a link or a resultant setting.

## Code example

The example enumerates GPO permissions. Pair this with a review of links, filters and resultant policy on an applicable test system.

```powershell
Get-GPO -All | ForEach-Object {
  Get-GPPermission -Guid $_.Id -All |
    Select-Object @{n="GPO";e={$_.Name}},
                  Trustee, Permission
}
```

## Result and analysis

Compare the intended target scope with gpresult output and the actual policy state. Explain filtering, inheritance or replication issues when expected settings are absent.

## Remediation and lessons

Limit edit rights, separate policy authorship from link management, remove stale delegations and validate changes against a representative test computer before wider deployment.
