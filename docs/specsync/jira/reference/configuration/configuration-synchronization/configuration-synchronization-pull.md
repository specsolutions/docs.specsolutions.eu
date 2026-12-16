# pull

This configuration section contains settings to configure the pull behavior.

Read more about the pull behavior in the [Two-way synchronization](<https://docs.specsolutions.eu/specsync/jira/features/pull-features/two-way-synchronization.md>) concept description.

> [!NOTE]
>
> The two-way synchronization is an [Enterprise feature](<https://docs.specsolutions.eu/specsync/jira/licensing.md>).

The following example shows the available options within this sub-section.

```javascript
{
  ...
  "synchronization": {
    ...
    "pull": {
      "enabled": true,
      "enableCreatingNewLocalTestCases": false,
      "conflictResolution": "interactive"
    },
    ...
  },
  ...
}
```

## Settings

| Setting | Description | Default |
| --- | --- | --- |
| `enabled` | Enables changing the scenarios in the local repository based on the remote test cases. | `false` |
| `enableCreatingNewLocalTestCases` | Enables creating new local test cases from remote Test Cases that are not linked yet. | `false` |
| `conflictResolution` | Sets the conflict resolution method for pull. See [Synchronization conflict resolution](<https://docs.specsolutions.eu/specsync/jira/features/common-synchronization-features/synchronization-conflict-resolution.md>) for details. Possible values: `interactive`, `overwrite`, `overwriteWithWarning`, `skip`, `skipWithWarning`, `error`. | `interactive` |

> [!WARNING]
>
> The *Creating new scenarios from Test Cases* feature and the related `enableCreatingNewLocalTestCases` setting is planned for a future version of SpecSync for Jira. Please check the [Roadmap](<https://docs.specsolutions.eu/specsync/jira/roadmap.md>) for details.

-
-
