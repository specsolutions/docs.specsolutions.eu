# iterationPath

This configuration section contains settings to configure how the test case *iteration path* field should be updated.

Read more about the setting the *area path* and *iteration path* fields in the [Add new test cases to an Area or an Iteration](<https://docs.specsolutions.eu/specsync/features/push-features/add-new-test-cases-to-an-area-or-an-iteration.md>) concept description.

The following example shows the available options within this sub-section.

```javascript
{
  ...
  "synchronization": {
    ...
    "iterationPath": {
      "mode": "setOnLink",
      "value": "\\Iteration1"
    },
    ...
  },
  ...
}
```

The `iterationPath` setting is a shortcut for configuring the [`synchronization/fieldUpdates` section](<https://docs.specsolutions.eu/specsync/reference/configuration/configuration-synchronization/configuration-synchronization-fieldupdates.md>). The example above is equivalent to the following `fieldUpdates` setting:

```javascript
{
  "synchronization": {
    "fieldUpdates": {
      "System.IterationPath": {
        "value": "project-name\\Iteration1",
        "update": "onCreate"
      }
    }
  },
}
```

## Settings

| Setting | Description | Default |
| --- | --- | --- |
| `mode` | Specifies how the path of the test case should be updated. `notSet`: the path is not set; `setOnLink`: the path is set when the test case is created and linked to the scenario, but it is not updated later on. Possible values: `notSet`, `setOnLink`. | mandatory |
| `value` | The path to set for test cases (e.g. `\MyArea` or `\Iteration1`). The project name prefix can be omitted. Mandatory when `mode` is `setOnLink`. | not specified |

-
-
