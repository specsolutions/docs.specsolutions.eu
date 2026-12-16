# format

This configuration section contains settings to configure the format of the synchronized test case.

Read more about the test case format options in the [Configuring the format of the synchronized test cases](<https://docs.specsolutions.eu/specsync/jira/features/push-features/configuring-the-format-of-the-synchronized-test-cases.md>) concept description.

The following example shows the available options within this sub-section.

```javascript
{
  ...
  "synchronization": {
    ...
    "format": {
      "prefixBackgroundSteps": true,
      "prefixTitle": true,
      "showParameterListStep": "whenUnusedParameters",
      "normalizeRepeatingStepKeywords": false
    }
  },
  ...
}
```

## Settings

| Setting | Description | Default |
| --- | --- | --- |
| `prefixBackgroundSteps` | If set to `true`, `Background` steps will be synchronized with the `Background:` prefix. | `true` |
| `prefixTitle` | If set to `true`, the test case title will be synchronized with the `Scenario:` or `Scenario Outline:` prefix. | `true` |
| `normalizeRepeatingStepKeywords` | If set to `true`, the repeating step keywords (e.g. `Given`-`Given`) will be normalized using the `And` keyword (e.g. `Given`-`And`). | `false` |

-
-
