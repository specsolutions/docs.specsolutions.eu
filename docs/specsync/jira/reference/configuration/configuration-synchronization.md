# synchronization

This configuration section contains synchronization settings.

The following example shows the available options within this section.

```javascript
{
  ...
  "synchronization": {
    "disableLocalChanges": false,
    "testCaseTagPrefix": "tc",
    "tagPrefixSeparators": [":"],
    "pull": {
      "enabled": true,
      "enableCreatingNewLocalTestCases": false
    },
    "links": [
      {
        "targetType": "Product Backlog Item",
        "tagPrefix": "pbi",
        "relationship": "Child"
      },
      {
        "tagPrefix": "bug"
      }
    ],
    "attachments": {
      "enabled": true,
      "tagPrefixes": [
        "wireframe",
        "specification"
      ],
      "baseFolder": "resources/files"
    },
    "format": {
      "prefixBackgroundSteps": true,
      "prefixTitle": true,
      "showParameterListStep": "whenUnusedParameters"
    }
  },
  ...
}
```

## Settings

For sub-section settings, click on the name of the setting for details.

| Setting | Description | Default |
| --- | --- | --- |
| `tagPrefixSeparators` | Specifies one or more tag prefix separators to recognize in order to be able to support links like `@story=42`. For creating tags, the first separator is used. | `:` |
| `testCaseTagPrefix` | The tag prefix for specifying the test cases. E.g. specify `testcase` for referring to test cases using a tag, like `@testcase:P01-T1234`. | `tc` |
| `linkLabelSeparator` | Specifies the link label separator in order to be able to support links like `@story:42;this_is_the_title`. | `;` |
| `disableLocalChanges` | Disables changing feature files in the local repository. If set to `true` (called 'build server mode'), only those changes will be performed that do not need any change in the local feature files. Linking new scenarios or pulling changes from test cases will be skipped. Can be overridden by the `--disableLocalChanges` [command line option](<https://docs.specsolutions.eu/specsync/jira/reference/command-line-reference/push-command.md>). See [Synchronizing test cases from build](<https://docs.specsolutions.eu/specsync/jira/important-concepts/synchronizing-test-cases-from-build.md>) for details. | `false` |
| [`pull`](<https://docs.specsolutions.eu/specsync/jira/reference/configuration/configuration-synchronization/configuration-synchronization-pull.md>) | Settings to customize pull behavior. See [Two-way synchronization](<https://docs.specsolutions.eu/specsync/jira/features/pull-features/two-way-synchronization.md>) for details. |  |
| [`push`](<https://docs.specsolutions.eu/specsync/jira/reference/configuration/configuration-synchronization/configuration-synchronization-push.md>) | Settings to customize push behavior. See [Pushing scenario changes to Test Cases](<https://docs.specsolutions.eu/specsync/jira/features/push-features/pushing-scenario-changes-to-test-cases.md>) for details. |  |
| [`links`](<https://docs.specsolutions.eu/specsync/jira/reference/configuration/configuration-synchronization/configuration-synchronization-links.md>) | Settings to customize how test case links should be updated based on the tags of the scenario. See [Linking work items using tags](<https://docs.specsolutions.eu/specsync/jira/features/common-synchronization-features/linking-work-items-with-tags.md>) for details. |  |
| [`format`](<https://docs.specsolutions.eu/specsync/jira/reference/configuration/configuration-synchronization/configuration-synchronization-format.md>) | Settings to customize the test case format. See [Configuring the format of the synchronized test cases](<https://docs.specsolutions.eu/specsync/jira/features/push-features/configuring-the-format-of-the-synchronized-test-cases.md>) for details. |  |
| [`fieldUpdates`](<https://docs.specsolutions.eu/specsync/jira/reference/configuration/configuration-synchronization/configuration-synchronization-fieldupdates.md>) | Specifies how the fields of the Test Case that are not managed by SpecSync should be updated. It can contain update rules in `key: value` format, where the key is a field name or identifier and the value is the value to update to or an update specifier. See [Update Test Case fields](<https://docs.specsolutions.eu/specsync/jira/features/push-features/update-test-case-fields.md>) for details. |  |

-
