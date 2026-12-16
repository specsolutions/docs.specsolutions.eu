# push

This configuration section contains settings to configure the push behavior.

Read more about the push behavior in the [Pushing scenario changes to Test Cases](<https://docs.specsolutions.eu/specsync/jira/features/push-features/pushing-scenario-changes-to-test-cases.md>) concept description.

The following example shows the available options within this sub-section.

```javascript
{
  ...
  "synchronization": {
    ...
    "push": {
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
| `conflictResolution` | Sets the conflict resolution method for push. See [Synchronization conflict resolution](<https://docs.specsolutions.eu/specsync/jira/features/common-synchronization-features/synchronization-conflict-resolution.md>) for details. Possible values: `interactive`, `overwrite`, `overwriteWithWarning`, `skip`, `skipWithWarning`, `error`. | `overwrite` |
| `configurationConflictResolution` | Sets the conflict resolution method for handling conflicting updates of different SpecSync configurations. See [Configuration key](<https://docs.specsolutions.eu/specsync/jira/features/common-synchronization-features/configuration-key.md>) for details. Possible values: `overwrite`, `overwriteWithWarning`, `skip`, `skipWithWarning`, `error`. | `overwriteWithWarning` |

-
-
