# customizations

This configuration section contains settings for configuring customizations.

> [!NOTE]
>
> The customizations described here are [Enterprise features](<https://docs.specsolutions.eu/specsync/jira/licensing.md>).

The following example shows the available options within this section.

```javascript
{
  ...
 "customizations": {
    "fieldDefaults": {
      "enabled": true,
      "defaultValues": {
        "MyCompany.MyCustomField": "Default 1",
        "MyCompany.OtherCustomField": "Default 2"
      }
    },
    "customFieldUpdates": {
      "enabled": true,
      "updates": {
        "System.Description": "Synchronized from feature {feature-name}{br}{feature-description}"
      }
    },
    "ignoreTestCaseSteps": {
      "enabled": true,
      "ignoredPrefixes": [ "COMMENT" ]
    },
    "ignoreTestCaseTags": {
      "enabled": true,
      "tags": [ "mytag", "ado-tag*" ]
    },
    "ignoreNotSupportedLocalTags": {
      "enabled": true,
      "supportedTags": [ "@myTag", "@otherTag" ]
    }    
    "tagTextMapTransformation": {
      "enabled": true,
      "textMap": {
        "_": " "
      }
    },
    "branchTag": {
      "enabled": true,
      "prefix": "tc.mybranch"
    },
    "linkOnChange": {
      "enabled": true,
      "links": [
        {
          "targetId": "{env:CURRENT_STORY}",
        }
      ]
    },
    "synchronizeLinkedResourceTitles": {
      "enabled": true,
      "linkTagPrefixes": [ "story" ]
    },
    "doNotSynchronizeTitle": {
      "enabled": true
    },
    "additionalSteps": {
      "enabled": true,
      "rules": [
        {
          "condition": "@given:*",
          "step": "Given {1:UnderscoreToSpace}"
        },
        {
          "condition": "@when:*",
          "step": "When {1:UnderscoreToSpace}"
        },
        {
          "condition": "@then:*",
          "step": "Then {1:UnderscoreToSpace}",
          "isOutcomeStep": true
        }
      ]
    }
  }
  ...
}
```

## Available customizations

| Setting | Description | Default |
| --- | --- | --- |
| [`branchTag`](<#branchtag>) | Supports synchronization of scenarios on feature branches. |  |
| [`fieldDefaults`](<#fielddefaults>) | Enables setting default values to test case fields. Useful for custom Jira process templates. |  |
| [`ignoreTestCaseSteps`](<#ignoretestcasesteps>) | Can ignore (leave unchanged) test case steps with a specific prefix. |  |
| [`ignoreTestCaseTags`](<#ignoretestcasetags>) | Can ignore (leave unchanged even if there is no corresponding scenario tag) Test Case tags. The tag specification can use wildcards. |  |
| [`ignoreNotSupportedLocalTags`](<#ignorenotsupportedlocaltags>) | Can be used to specify supported tags. SpecSync will only synchronize the supported tags and ignore all others. |  |
| [`tagTextMapTransformation`](<#tagtextmaptransformation>) | Can substitute characters or sub-strings in tags when synchronizing to Jira. |  |
| [`linkOnChange`](<#linkonchange>) | Allows linking changed Test Cases to the issue or pull request that is related to the change. |  |
| [`synchronizeLinkedResourceTitles`](<#synchronizelinkedresourcetitles>) | Synchronizes linked resource (issue) titles back to the local test case tags in `@story:P01-123;This_is_the_story_title` format. |  |
| [`doNotSynchronizeTitle`](<#donotsynchronizetitle>) | Skips synchronizing the Test Case `Title` field. |  |
| [`additionalSteps`](<#additionalsteps>) | Allows registering additional steps to the synchronized Test Case based on local artifact conditions. |  |

### fieldDefaults

Enables setting default values to test case fields. Useful for custom Jira process templates. See [Customization: Setting Test Case fields with default values](<https://docs.specsolutions.eu/specsync/jira/features/push-features/customization-setting-test-case-fields-with-default-values.md>) for details.

| Setting | Description | Default |
| --- | --- | --- |
| `enabled` | Enables the customization. | mandatory |
| `defaultValues` | Default setting rules in `key: value` format, where the key is the identifier of the Jira field and the value is the value to set the field to when the Test Case is created. | mandatory |

The `fieldDefaults` customization setting is a shortcut for configuring the [`synchronization/fieldUpdates` section](<https://docs.specsolutions.eu/specsync/jira/reference/configuration/configuration-synchronization/configuration-synchronization-fieldupdates.md>). The example above is equivalent to the following `fieldUpdates` setting:

```javascript
{
  "synchronization": {
    "fieldUpdates": {
      "MyCompany.MyCustomField": {
        "value": "Default 1",
        "update": "onCreate"
      },
      "MyCompany.OtherCustomField": {
        "value": "Default 2",
        "update": "onCreate"
      }
    }
  },
}
```

### customFieldUpdates

Enables updating test case fields that are normally not changed by SpecSync. See [Customization: Update custom Test Case fields on push](<https://docs.specsolutions.eu/specsync/jira/features/push-features/customization-update-custom-test-case-fields-on-push.md>) for details.

| Setting | Description | Default |
| --- | --- | --- |
| `enabled` | Enables the customization. | `false` |
| `updates` | A list of key-value pair, where the key is the canonical name of the field to be updated (e.g. `System.Description`) and the value is the template to be used to update the field. The template can contain placeholders listed in the [reference](<https://docs.specsolutions.eu/specsync/jira/reference/configuration/configuration-synchronization/configuration-synchronization-fieldupdates.md#update-placeholders>). | mandatory |

The `customFieldUpdates` customization setting is a shortcut for configuring the [`synchronization/fieldUpdates` section](<https://docs.specsolutions.eu/specsync/jira/reference/configuration/configuration-synchronization/configuration-synchronization-fieldupdates.md>). The example above is equivalent to the following `fieldUpdates` setting:

```javascript
{
  "synchronization": {
    "fieldUpdates": {
      "System.Description": {
        "value": "Synchronized from feature {feature-name}{br}{feature-description}"
      }
    }
  },
}
```

### ignoreTestCaseSteps

Can ignore (leave unchanged) test case steps with a specific prefix. See [Customization: Ignoring marked Test Case steps](<https://docs.specsolutions.eu/specsync/jira/features/push-features/customization-ignoring-marked-test-case-steps.md>) for details.

| Setting | Description | Default |
| --- | --- | --- |
| `enabled` | Enables the customization. | mandatory |
| `ignoredPrefixes` | The list of prefixes. The test case steps starting with any of these prefixes will be ignored. The comparison is case-insensitive. | mandatory |

### ignoreTestCaseTags

Can ignore (leave unchanged) test case tags. See [Customization: Ignoring Test Case Tags](<https://docs.specsolutions.eu/specsync/jira/features/push-features/customization-ignoring-test-case-tags.md>) for details.

| Setting | Description | Default |
| --- | --- | --- |
| `enabled` | Enables the customization. | mandatory |
| `tags` | The list of Test Case tags. The list can contain full tag names (e.g. `my-tag1`) or tag name patterns with wildcards (e.g. `my-tag*`, `area-*-enabled`). | mandatory |

### ignoreNotSupportedLocalTags

Can be used to specify supported tags. SpecSync will only synchronize the supported tags and ignore all others. See [customization-ignore-non-supported-local-tags.md](<https://docs.specsolutions.eu/specsync/jira/features/push-features/customization-ignore-non-supported-local-tags.md> "mention") for details.

| Setting | Description | Default |
| --- | --- | --- |
| `enabled` | Enables the customization. | mandatory |
| `supportedTags` | The list of local (scenario) tags that can be synchronized to Jira. This setting cannot be used together with `notSupportedTags`. The list can contain full tag names (e.g. `@my-tag1`) or tag name patterns with wildcards (e.g. `@my-tag*`, `@area-*-enabled`). | empty (no tags are supported) |
| `notSupportedTags` | The list of local (scenario) tags that cannot be synchronized to Jira. This setting cannot be used together with `supportedTags`. The list can contain full tag names (e.g. `@my-tag1`) or tag name patterns with wildcards (e.g. `@my-tag*`, `@area-*-enabled`). | `supportedTags` setting is used |

### tagTextMapTransformation

Can substitute characters or sub-strings in tags when synchronizing to Jira. E.g. underscores (`_`) in scenario tags can be represented with spaces in Test Case tags. See [Customization: Mapping tags](<https://docs.specsolutions.eu/specsync/jira/features/push-features/customization-mapping-tags.md>) for details.

| Setting | Description | Default |
| --- | --- | --- |
| `enabled` | Enables the customization. | mandatory |
| `textMap` | Character or substring replacement rules in `X: Y` format, where `X` is a substring in the Gherkin tag and `Y` is a substring in the Jira tag. | mandatory |

### branchTag

Supports synchronization of scenarios on feature branches. See [Customization: Synchronizing scenarios from feature branches](<https://docs.specsolutions.eu/specsync/jira/features/push-features/customization-support-synchronizing-scenarios-from-a-branch.md>) for details.

| Setting | Description | Default |
| --- | --- | --- |
| `enabled` | Enables the customization. | mandatory |
| `prefix` | The tag prefix to be used for linking scenarios that are updated on a branch. E.g. the prefix `tc.mybranch` will generate tags, like `@tc.mybranch:P01-T1234`. | mandatory |

### linkOnChange

Allows linking changed Test Cases to a work item or pull request, related to the change. See [Customization: Automatically link changed Test Cases](<https://docs.specsolutions.eu/specsync/jira/features/push-features/customization-automatically-link-changed-test-cases.md>) for details.

| Setting | Description | Default |
| --- | --- | --- |
| `enabled` | Enables the customization. | mandatory |
| `links` | The links that should be established on change. | mandatory |
| `links[]/targetId` | The ID of the issue or pull request to link to. Placeholders, like `{env:ENVIRONMENT_VARIABLE}` can be used. | mandatory |
| `links[]/relationship` | Specifies the relationship for the created link. E.g. specifying `Parent` means that the linked issue will be the parent of the Test Case. | `Tests` relationship is established |
| `links[]/linkTemplate` | Specifies the HTTP link template of the related artifact. The link template can use the specified value using the `{id}` placeholder. | no template used |
| `links[]/targetType` | The type of the Jira issue the link refers to. It is verified at the time the link is established. | can link to any issue type |

### synchronizeLinkedResourceTitles

Allows synchronizing linked artifact (issue) titles back to the local test case tags in `@story:P01-123;This_is_the_story_title` format. See [Customization: Synchronize linked resource titles](<https://docs.specsolutions.eu/specsync/jira/features/push-features/customization-sync-linked-artifact-titles.md>) for details.

| Setting | Description | Default |
| --- | --- | --- |
| `enabled` | Enables the customization. | mandatory |
| `linkTagPrefixes` | Specifies the issue links to be considered. | mandatory |

### doNotSynchronizeTitle

Skips synchronizing the Test Case title field (*Summary*, *Name*). See [Customization: Do not synchronize title](<https://docs.specsolutions.eu/specsync/jira/features/push-features/customization-do-not-synchronize-title.md>) for details.

| Setting | Description | Default |
| --- | --- | --- |
| `enabled` | Enables the customization. | mandatory |

### additionalSteps

Specifies additional steps to be executed during synchronization. See [Customization: Additional steps](<https://docs.specsolutions.eu/specsync/jira/features/push-features/customization-additional-steps.md>) for details.

| Setting | Description | Default |
| --- | --- | --- |
| `enabled` | Enables the customization. | mandatory |
| `rules` | The rules to add new steps. A simple string can be used for a step that is always added to the end. | mandatory |
| `rules[]/position` | The position where the step must be inserted. Specifying `1` inserts the step to the top. | the step is inserted to the end |
| `rules[]/condition` | A [local test case condition](<https://docs.specsolutions.eu/specsync/jira/features/general-features/local-test-case-conditions.md>) of scenarios that should be considered for the additional step (e.g. `@inprogress`, `not @ready`). | all scenarios considered |
| `rules[]/step` | The value of the step. Can contain placeholders, like `{scenario-name}` or `{1}`. The latter inserts the tag name wildcard match from the condition. | mandatory |
| `rules[]/isOutcomeStep` | Specifies whether the additional step should be considered as an outcome step. | `false` |

-
