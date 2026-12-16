# customizations

This configuration section contains settings for configuring customizations.

> [!NOTE]
>
> The customizations described here are [Enterprise features](<https://docs.specsolutions.eu/specsync/licensing.md>).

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
    "requirementSynchronization": {
      "enabled": true,
      "requirements": [
        {
          "targetType": "User Story",
          "condition": "$sourceFile ~ **/*.requirement.feature",
          "tagPrefix": "req",
          "linkFolderTests": true
        }
      ]
    },
    "multiSuitePublishTestResults": {
      "enabled": true,
      "testPlan": "My Plan",
      "suites": [
        { "path": "SuiteA" },
        { "path": "SuiteB" },
        "#3456"
      ],
      "includeSubSuites": true,
      "publishToRequirementBasedTestSuites": true,
      "linkTagPrefixes": [ "bug" ]
    },
    "resetTestCaseState": {
      "enabled": true,
      "state": "Ready",
      "condition": "@ready"
    },
    "addTestCasesToSuites": {
      "enabled": true,
      "testSuites": [
        {
          "path": "Important Logic",
          "condition": "@important and not @external"
        }
      ]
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
| [`fieldDefaults`](<#fielddefaults>) | Enables setting default values to test case fields. Useful for custom Azure DevOps process templates. |  |
| [`ignoreTestCaseSteps`](<#ignoretestcasesteps>) | Can ignore (leave unchanged) test case steps with a specific prefix. |  |
| [`ignoreTestCaseTags`](<#ignoretestcasetags>) | Can ignore (leave unchanged even if there is no corresponding scenario tag) Test Case tags. The tag specification can use wildcards. |  |
| [`ignoreNotSupportedLocalTags`](<#ignorenotsupportedlocaltags>) | Can be used to specify supported tags. SpecSync will only synchronize the supported tags and ignore all others. |  |
| [`multiSuitePublishTestResults`](<#multisuitepublishtestresults>) | Allows publishing test results to multiple Test Suites. |  |
| [`tagTextMapTransformation`](<#tagtextmaptransformation>) | Can substitute characters or sub-strings in tags when synchronizing to Azure DevOps. |  |
| [`resetTestCaseState`](<#resettestcasestate>) | Resets the Test Case state as a separate Test Case update when a change has been synchronized. |  |
| [`linkOnChange`](<#linkonchange>) | Allows linking changed Test Cases to the work item or pull request that is related to the change. |  |
| [`synchronizeLinkedResourceTitles`](<#synchronizelinkedresourcetitles>) | Synchronizes linked resource (work item) titles back to the local test case tags in `@story:123;This_is_the_story_title` format. |  |
| [`doNotSynchronizeTitle`](<#donotsynchronizetitle>) | Skips synchronizing the Test Case `Title` field. |  |
| [`requirementSynchronization`](<#requirementsynchronization>) | Enables synchronization of requirements to Azure DevOps work items. |  |
| [`additionalSteps`](<#additionalsteps>) | Allows registering additional steps to the synchronized Test Case based on local artifact conditions. |  |

### fieldDefaults

Enables setting default values to test case fields. Useful for custom Azure DevOps process templates. See [Customization: Setting Test Case fields with default values](<https://docs.specsolutions.eu/specsync/features/push-features/customization-setting-test-case-fields-with-default-values.md>) for details.

| Setting | Description | Default |
| --- | --- | --- |
| `enabled` | Enables the customization. | mandatory |
| `defaultValues` | Default setting rules in `key: value` format, where the key is the identifier of the Azure DevOps field and the value is the value to set the field to when the Test Case is created. | mandatory |

The `fieldDefaults` customization setting is a shortcut for configuring the [`synchronization/fieldUpdates` section](<https://docs.specsolutions.eu/specsync/reference/configuration/configuration-synchronization/configuration-synchronization-fieldupdates.md>). The example above is equivalent to the following `fieldUpdates` setting:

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

Enables updating test case fields that are normally not changed by SpecSync. See [Customization: Update custom Test Case fields on push](<https://docs.specsolutions.eu/specsync/features/push-features/customization-update-custom-test-case-fields-on-push.md>) for details.

| Setting | Description | Default |
| --- | --- | --- |
| `enabled` | Enables the customization. | `false` |
| `updates` | A list of key-value pair, where the key is the canonical name of the field to be updated (e.g. `System.Description`) and the value is the template to be used to update the field. The template can contain placeholders listed in the [reference](<https://docs.specsolutions.eu/specsync/reference/configuration/configuration-synchronization/configuration-synchronization-fieldupdates.md#update-placeholders>). | mandatory |

The `customFieldUpdates` customization setting is a shortcut for configuring the [`synchronization/fieldUpdates` section](<https://docs.specsolutions.eu/specsync/reference/configuration/configuration-synchronization/configuration-synchronization-fieldupdates.md>). The example above is equivalent to the following `fieldUpdates` setting:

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

Can ignore (leave unchanged) test case steps with a specific prefix. See [Customization: Ignoring marked Test Case steps](<https://docs.specsolutions.eu/specsync/features/push-features/customization-ignoring-marked-test-case-steps.md>) for details.

| Setting | Description | Default |
| --- | --- | --- |
| `enabled` | Enables the customization. | mandatory |
| `ignoredPrefixes` | The list of prefixes. The test case steps starting with any of these prefixes will be ignored. The comparison is case-insensitive. | mandatory |

### ignoreTestCaseTags

Can ignore (leave unchanged) test case tags. See [Customization: Ignoring Test Case Tags](<https://docs.specsolutions.eu/specsync/features/push-features/customization-ignoring-test-case-tags.md>) for details.

| Setting | Description | Default |
| --- | --- | --- |
| `enabled` | Enables the customization. | mandatory |
| `tags` | The list of Test Case tags. The list can contain full tag names (e.g. `my-tag1`) or tag name patterns with wildcards (e.g. `my-tag*`, `area-*-enabled`). | mandatory |

### ignoreNotSupportedLocalTags

Can be used to specify supported tags. SpecSync will only synchronize the supported tags and ignore all others. See [customization-ignore-non-supported-local-tags.md](<https://docs.specsolutions.eu/specsync/features/push-features/customization-ignore-non-supported-local-tags.md> "mention") for details.

| Setting | Description | Default |
| --- | --- | --- |
| `enabled` | Enables the customization. | mandatory |
| `supportedTags` | The list of local (scenario) tags that can be synchronized to Azure DevOps. This setting cannot be used together with `notSupportedTags`. The list can contain full tag names (e.g. `@my-tag1`) or tag name patterns with wildcards (e.g. `@my-tag*`, `@area-*-enabled`). | empty (no tags are supported) |
| `notSupportedTags` | The list of local (scenario) tags that cannot be synchronized to Azure DevOps. This setting cannot be used together with `supportedTags`. The list can contain full tag names (e.g. `@my-tag1`) or tag name patterns with wildcards (e.g. `@my-tag*`, `@area-*-enabled`). | `supportedTags` setting is used |

### tagTextMapTransformation

Can substitute characters or sub-strings in tags when synchronizing to Azure DevOps. E.g. underscores (`_`) in scenario tags can be represented with spaces in Test Case tags. See [Customization: Mapping tags](<https://docs.specsolutions.eu/specsync/features/push-features/customization-mapping-tags.md>) for details.

| Setting | Description | Default |
| --- | --- | --- |
| `enabled` | Enables the customization. | mandatory |
| `textMap` | Character or substring replacement rules in `X: Y` format, where `X` is a substring in the Gherkin tag and `Y` is a substring in the Azure DevOps tag. | mandatory |

### multiSuitePublishTestResults

Allows publishing test results to multiple Test Suites. See [Customization: Publishing test results to multiple Test Suites](<https://docs.specsolutions.eu/specsync/features/test-result-publishing-features/customization-publishing-test-results-to-multiple-test-suite.md>) for details.

| Setting | Description | Default |
| --- | --- | --- |
| `enabled` | Enables the customization. | mandatory |
| `testPlan` | The name or ID of the Test Plan to search the Test Suites in, e.g. `My Plan` or `#1234`. | mandatory |
| `suites` | The list of Test Suites to additionally publish the test results to. The title of the Test Suite or a Test Suite specification can be used. | empty list |
| `suites[]/titleSearch` | The title of the Test Suite to search for. Cannot be used with `path` or `id`. For suites with non-unique names, please use the `id` or `path` setting. | either `path`, `titleSearch` or `id` is mandatory |
| `suites[]/id` | The ID of the Test Suite. Cannot be used with `path` or `titleSearch`. | either `path`, `titleSearch` or `id` is mandatory |
| `suites[]/path` | The path of the Test Suite within the Test Plan, separated by `/`, e.g. `Suite 1/Suite 2`. The value `/` refers to the root Test Suite of the Test Plan. Cannot be used with `titleSearch` or `id`. | either `path`, `titleSearch` or `id` is mandatory |
| `suites[]/testPlan` | The name or ID of the Test Plan to search the Test Suite in, e.g. `My Plan` or `#1234`. (Recommended) | not specified |
| `includeSubSuites` | When set to `true`, the results will be published not only to the specified suites, but also to their direct or indirect sub-suites. | `false` |
| `publishToAllSuites` | When set to `true`, SpecSync will publish the results to all Test Suites within the specified Test Plan. Cannot be used with `suites`, `includeSubSuites` and `publishToRequirementBasedTestSuites`. | `false` |
| `publishToRequirementBasedTestSuites` | When set to `true`, the results will also be published to the requirement-based suites of the work items linked to the test case. The considered link prefixes can be restricted using the `linkTagPrefixes` setting. | `false` |
| `linkTagPrefixes` | Restricts the work item links to be considered for `publishToRequirementBasedTestSuites`. | all links are considered |

### resetTestCaseState

Allows resetting Test Case state after change as a separate work item update based on tags. See [Customization: Reset Test Case state after change](<https://docs.specsolutions.eu/specsync/features/push-features/customization-reset-test-case-state-after-change.md>) for details.

| Setting | Description | Default |
| --- | --- | --- |
| `enabled` | Enables the customization. | mandatory |
| `state` | A state value (e.g. `Ready`) to set test case state to after updating a test case as a separate update. | mandatory |
| `condition` | A [local test case condition](<https://docs.specsolutions.eu/specsync/features/general-features/local-test-case-conditions.md>) of scenarios that should be included for state change (e.g. `@ready`, `not @inprogress`). | all scenarios included for state change |

### requirementSynchronization

Synchronizes requirement source documents (e.g. feature files) to Azure DevOps work items and optionally links nearby scenarios to those requirements. See [Customization: Requirement Synchronization](<https://docs.specsolutions.eu/specsync/features/push-features/customization-requirement-synchronization.md>) for details.

| Setting | Description | Default |
| --- | --- | --- |
| `enabled` | Enables the customization. | mandatory |
| `requirements` | Specifies the requirement types to be synchronized. | mandatory |
| `requirements[]/targetType` | Specifies the work item type to synchronize the requirement to (e.g. `User Story`). | mandatory |
| `requirements[]/condition` | An expression that specifies which files or nodes should be considered as requirement (e.g. `$sourceFile ~ **/*.requirement.feature`). | mandatory |
| `requirements[]/tagPrefix` | The tag prefix to identify the ID of the requirement (e.g. `req-id`). It must be unique. | mandatory |
| `requirements[]/source` | The synchronization source for the requirement. Possible values: `Feature`, `Rule`. | `Feature` |
| `requirements[]/acceptanceCriteriaSeparator` | A separator string that separates the acceptance criteria part from the requirement description (e.g. `Acceptance Criteria:`). | acceptance criteria is not parsed from description |
| `requirements[]/linkFolderTests` | Specifies whether the local test cases in the folder and sub-folders of the requirement should be automatically linked to the requirement. Can only be used for `Feature` source. | `false` |
| `requirements[]/linkContainerTests` | Specifies whether the local test cases in the file of the requirement should be automatically linked to the requirement. Can only be used for `Feature` source. | `false` |
| `requirements[]/branchTagPrefix` | When used together with the `branchTag` customization, the branch tag prefix for the requirement can be specified here. | the requirement is updated directly |
| `requirements[]/links` | Settings to customize how the links of the requirement should be updated based on its tags. It has the same settings as [`synchronization/links`](<https://docs.specsolutions.eu/specsync/reference/configuration/configuration-synchronization/configuration-synchronization-links.md>). |  |
| `requirements[]/fieldUpdates` | Specifies how the fields of the requirement that are not managed by SpecSync should be updated. It can contain update rules in `key: value` format, where the key is a field name or identifier and the value is the value to update to or an update specifier. It has the same settings as [`synchronization/fieldUpdates`](<https://docs.specsolutions.eu/specsync/reference/configuration/configuration-synchronization/configuration-synchronization-fieldupdates.md>). |  |
| `requirements[]/linkOnChange` | Allows linking changed requirements to a work item or pull request, related to the change. |  |
| `requirements[]/linkOnChange/enabled` | Enables the customization. | mandatory |
| `requirements[]/linkOnChange/links` | The links that should be established on change. | mandatory |
| `requirements[]/linkOnChange/links[]/targetId` | The ID of the work item or pull request to link to. Placeholders, like `{env:ENVIRONMENT_VARIABLE}` can be used. | mandatory |
| `requirements[]/linkOnChange/links[]/relationship` | Specifies the relationship for the created link. It has to be set to `Pull Request` for Azure DevOps Pull Requests, to `GitHub Pull Request` for GitHub Pull Requests and to `Hyperlink` for hyperlinks. E.g. specifying `Parent` means that the linked work item will be the parent of the Test Case. See [Linking GitHub pull requests when the test case changes](<https://docs.specsolutions.eu/specsync/important-concepts/how-to-link-github-pull-requests.md#linking-github-pull-requests-when-the-test-case-changes>) for details. | `Tests` relationship is established |
| `requirements[]/linkOnChange/links[]/linkTemplate` | Specifies the HTTP link template of the related artifact (for `GitHub Pull Request` and `Hyperlink` relationship). The link template can use the specified value using the `{id}` placeholder. | no template used |
| `requirements[]/linkOnChange/links[]/targetType` | The type of the Azure DevOps work item the link refers to. It is verified at the time the link is established. | can link to any work item type |

### addTestCasesToSuites

> [!WARNING]
>
> Deprecated: `addTestCasesToSuites` has been replaced by `hierarchies`. Please use the [hierarchies configuration](<https://docs.specsolutions.eu/specsync/features/common-synchronization-features/synchronizing-test-case-hierarchies.md>) for new setups. You can automatically migrate your existing configuration by running the [`specsync upgrade` command](<https://docs.specsolutions.eu/specsync/features/general-features/configuration-wizards.md#upgrade-wizard>).
>
> The legacy *Add Test Cases to Suites* customization remains supported for backward compatibility but will be removed in a future major release.

Allows including the synchronized Test Cases into various static Test Suites based on conditions. See [Customization: Add Test Cases to Suites](<https://docs.specsolutions.eu/specsync/features/push-features/customization-add-test-cases-to-suites.md>) for details.

| Setting | Description | Default |
| --- | --- | --- |
| `enabled` | Enables the customization. | `false` |
| `testPlan` | The name or ID of the default Test Plan to search or create the test suites in. Can be overridden for specific suites. E.g. `My Plan` or `#1234`. | all test plans are scanned through |
| `testSuites[]/name` | The name of the Test Suite | either `name`, `id` or `path` is mandatory |
| `testSuites[]/id` | The ID of the Test Suite | either `name`, `id` or `path` is mandatory |
| `testSuites[]/path` | The path of the Test Suite from the root of the Test Plan, separated by `/` (e.g. `Ordering/Card Payment`). | either `name`, `id` or `path` is mandatory |
| `testSuites[]/testPlan` | The name or ID of the Test Plan to search or create the test suite in, e.g. `My Plan` or `#1234`. (Optional, improves performance) | not specified |
| `testSuites[]/condition` | A [local test case condition](<https://docs.specsolutions.eu/specsync/features/general-features/local-test-case-conditions.md>) of scenarios for which the linked Test Case should be included in the Suite (e.g. `@ready`, `not @inprogress`). | all scenarios are considered |

### branchTag

Supports synchronization of scenarios on feature branches. See [Customization: Synchronizing scenarios from feature branches](<https://docs.specsolutions.eu/specsync/features/push-features/customization-support-synchronizing-scenarios-from-a-branch.md>) for details.

| Setting | Description | Default |
| --- | --- | --- |
| `enabled` | Enables the customization. | mandatory |
| `prefix` | The tag prefix to be used for linking scenarios that are updated on a branch. E.g. the prefix `tc.mybranch` will generate tags, like `@tc.mybranch:1234`. | mandatory |

### linkOnChange

Allows linking changed Test Cases to a work item or pull request, related to the change. See [Customization: Automatically link changed Test Cases](<https://docs.specsolutions.eu/specsync/features/push-features/customization-automatically-link-changed-test-cases.md>) for details.

| Setting | Description | Default |
| --- | --- | --- |
| `enabled` | Enables the customization. | mandatory |
| `links` | The links that should be established on change. | mandatory |
| `links[]/targetId` | The ID of the work item or pull request to link to. Placeholders, like `{env:ENVIRONMENT_VARIABLE}` can be used. | mandatory |
| `links[]/relationship` | Specifies the relationship for the created link. It has to be set to `Pull Request` for Azure DevOps Pull Requests, to `GitHub Pull Request` for GitHub Pull Requests and to `Hyperlink` for hyperlinks. E.g. specifying `Parent` means that the linked work item will be the parent of the Test Case. See [Linking GitHub pull requests when the test case changes](<https://docs.specsolutions.eu/specsync/important-concepts/how-to-link-github-pull-requests.md#linking-github-pull-requests-when-the-test-case-changes>) for details. | `Tests` relationship is established |
| `links[]/linkTemplate` | Specifies the HTTP link template of the related artifact (for `GitHub Pull Request` and `Hyperlink` relationship). The link template can use the specified value using the `{id}` placeholder. | no template used |
| `links[]/targetType` | The type of the Azure DevOps work item the link refers to. It is verified at the time the link is established. | can link to any work item type |

### synchronizeLinkedResourceTitles

Allows synchronizing linked artifact (work item) titles back to the local test case tags in `@story:123;This_is_the_story_title` format. See [Customization: Synchronize linked resource titles](<https://docs.specsolutions.eu/specsync/features/push-features/customization-sync-linked-artifact-titles.md>) for details.

| Setting | Description | Default |
| --- | --- | --- |
| `enabled` | Enables the customization. | mandatory |
| `linkTagPrefixes` | Specifies the work item links to be considered. | mandatory |

### doNotSynchronizeTitle

Skips synchronizing the Test Case title field (`System.Title`). See [Customization: Do not synchronize title](<https://docs.specsolutions.eu/specsync/features/push-features/customization-do-not-synchronize-title.md>) for details.

| Setting | Description | Default |
| --- | --- | --- |
| `enabled` | Enables the customization. | mandatory |

### additionalSteps

Specifies additional steps to be executed during synchronization. See [Customization: Additional steps](<https://docs.specsolutions.eu/specsync/features/push-features/customization-additional-steps.md>) for details.

| Setting | Description | Default |
| --- | --- | --- |
| `enabled` | Enables the customization. | mandatory |
| `rules` | The rules to add new steps. A simple string can be used for a step that is always added to the end. | mandatory |
| `rules[]/position` | The position where the step must be inserted. Specifying `1` inserts the step to the top. | the step is inserted to the end |
| `rules[]/condition` | A [local test case condition](<https://docs.specsolutions.eu/specsync/features/general-features/local-test-case-conditions.md>) of scenarios that should be considered for the additional step (e.g. `@inprogress`, `not @ready`). | all scenarios considered |
| `rules[]/step` | The value of the step. Can contain placeholders, like `{scenario-name}` or `{1}`. The latter inserts the tag name wildcard match from the condition. | mandatory |
| `rules[]/isOutcomeStep` | Specifies whether the additional step should be considered as an outcome step. | `false` |

-
