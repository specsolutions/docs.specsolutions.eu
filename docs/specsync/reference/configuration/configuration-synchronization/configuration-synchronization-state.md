# state

This configuration section contains settings to configure how the test case *state* field should be updated. See [Setting Test Case State on change](<https://docs.specsolutions.eu/specsync/features/push-features/setting-test-case-state-on-change.md>) for details.

The following example shows the available options within this sub-section.

```javascript
{
  ...
  "synchronization": {
    ...
    "state": {
      "setValueOnChangeTo": "Design",
      "condition": "@ready"
    },
    ...
  },
  ...
}
```

The `state` setting is a shortcut for configuring the [`synchronization/fieldUpdates` section](<https://docs.specsolutions.eu/specsync/reference/configuration/configuration-synchronization/configuration-synchronization-fieldupdates.md>). The example above is equivalent to the following `fieldUpdates` setting:

```javascript
{
  "synchronization": {
    "fieldUpdates": {
      "System.State": {
        "condition": "@ready"
        "value": "Design",
        "update": "onCreateOrChange"
      }
    }
  },
}
```

## Settings

| Setting | Description | Default |
| --- | --- | --- |
| `setValueOnChangeTo` | A state value (e.g. `Design`) to set test case state to when creating or updating a test case during synchronization. Useful for setting back `Ready` test cases to `Design` on change. The possible values might depend on the process template your project uses. | don't change test case state |
| `condition` | A [local test case condition](<https://docs.specsolutions.eu/specsync/features/general-features/local-test-case-conditions.md>) of scenarios that should be included for state change (e.g. `@inprogress`, `not @ready`). | all scenarios included for state change |

-
-
