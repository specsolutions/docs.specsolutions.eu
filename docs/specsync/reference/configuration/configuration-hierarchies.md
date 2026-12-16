# hierarchies

Specifies Test Case hierarchies to construct from the synchronized Test Cases.

> [!WARNING]
>
> The Test Case hierarchy synchronization is only available to *SpecSync for Azure DevOps* currently. The feature will be available for *SpecSync for Jira* soon.

To read more about synchronizing Test Case hierarchies and further examples see the [Synchronizing Test Case hierarchies using Test Suites](<https://docs.specsolutions.eu/specsync/features/common-synchronization-features/synchronizing-test-case-hierarchies.md>) page.

> [!NOTE]
>
> Synchronizing to multiple hierarchies or hierarchies with more than 20 nodes requires an [Enterprise license](<https://docs.specsolutions.eu/specsync/licensing.md>).

The following example shows the most common options within this section.

specsync.json

```json
{
  ...
  "hierarchies": [
    {
      "name": "folder-hierarchy",
      "type": "folders",
      "condition": "not @ignore",
      "root": {
        "testPlan": "My plan",
        "path": "Scenarios by Folder"
      }
    }
  ],
  ...
}
```

## Settings

| Setting | Description | Default |
| --- | --- | --- |
| `name` | The unique name of the hierarchy. It can be used to refer to the hierarchy for other features (e.g. for publishing test results to that hierarchy). It is mandatory when multiple hierarchies are specified. | `default` |
| `type` | The type of the hierarchy to construct. See the [supported hierarchy types](<https://docs.specsolutions.eu/specsync/features/common-synchronization-features/synchronizing-test-case-hierarchies.md#supported-hierarchy-types>) for details. Possible values: `folders`, `foldersAndFiles`, `foldersAndDocumentNames`, `custom`, `single`, `levels`, `tag`. | mandatory |
| `root` | The root Test Suite for the hierarchy. The root location specified here will be mapped to the root of the hierarchy. The root can be specified with a Test Plan (`testPlan` setting) and a Test Suite within the Test Plan. If only a Test Plan is specified, the root Test Suite of the plan will be used as the root. | mandatory if `type` is `folders`, `foldersAndFiles`, `foldersAndDocumentNames`, `custom`, `levels` or `tag` |
| `root/titleSearch` | The title of the Test Suite to search for. Cannot be used with `path` or `id`. For suites with non-unique names, please use the `id` or `path` setting. | not specified |
| `root/id` | The ID of the Test Suite. Cannot be used with `path` or `titleSearch`. | not specified |
| `root/path` | The path of the Test Suite within the Test Plan, separated by `/`, e.g. `Suite 1/Suite 2`. The value `/` refers to the root Test Suite of the Test Plan. Cannot be used with `titleSearch` or `id`. | not specified |
| `root/testPlan` | The name or ID of the Test Plan to search the Test Suite in, e.g. `My Plan` or `#1234`. (Recommended) | mandatory |
| `onAdditionalNodes` | Specifies what to do if the hierarchy in Azure DevOps contains additional nodes (nodes that are not defined by the hierarchy). With `keep` the synchronized Test Cases are removed from the node, while `ignore` completely ignores the node, so Test Case duplicates are possible within the hierarchy. Possible values: `keep`, `warning`, `delete`, `ignore`. | `ignore` for `single` hierarchy type, `warning` for all others |
| `onAdditionalTestCases` | Specifies what to do if the hierarchy nodes in Azure DevOps contain additional Test Cases (test cases that were not synchronized by SpecSync). With `warning` a warning is displayed but test cases are kept. With `keep` the additional test cases remain in the node without warning. With `remove` the additional test cases are removed from the node. Possible values: `warning`, `keep`, `remove`. | `warning` |
| `condition` | A [local test case condition](<https://docs.specsolutions.eu/specsync/features/general-features/local-test-case-conditions.md>) of scenarios that should be included to the hierarchy (e.g. `@inprogress`, `not @ready`). | all scenarios included |
| `skipFolderPrefix` | For type `folders`, `foldersAndFiles` or `foldersAndDocumentNames`: A project-relative folder prefix to skip when constructing the hierarchy node path from the folder structure (e.g. `src/Features`). | the full project-relative path is used |
| `nodes` | For type `custom`: The nodes of the hierarchy. See the [`custom` type description](<https://docs.specsolutions.eu/specsync/features/common-synchronization-features/synchronizing-test-case-hierarchies.md#the-custom-hierarchy-type>) for details. | mandatory if `type` is `custom` |
| `nodes[]/path` | The path of the Test Suite within the hierarchy root, separated by `/`, e.g. `Suite 1/Suite 2`. The value `/` refers to the root Test Suite of the hierarchy. | mandatory |
| `nodes[]/condition` | A [local test case condition](<https://docs.specsolutions.eu/specsync/features/general-features/local-test-case-conditions.md>) of scenarios that should be included to the hierarchy node (e.g. `@inprogress`, `not @ready`). | all scenarios included |
| `node` | For type `single`: The single node of the hierarchy. See the [`single` type description](<https://docs.specsolutions.eu/specsync/features/common-synchronization-features/synchronizing-test-case-hierarchies.md#the-single-hierarchy-type>) for details. | mandatory if `type` is `single` |
| `node/titleSearch` | The title of the Test Suite to search for. Cannot be used with `path` or `id`. For suites with non-unique names, please use the `id` or `path` setting. | either `path`, `titleSearch` or `id` is mandatory |
| `node/id` | The ID of the Test Suite. Cannot be used with `path` or `titleSearch`. | either `path`, `titleSearch` or `id` is mandatory |
| `node/path` | The path of the Test Suite within the Test Plan, separated by `/`, e.g. `Suite 1/Suite 2`. The value `/` refers to the root Test Suite of the Test Plan. Cannot be used with `titleSearch` or `id`. | either `path`, `titleSearch` or `id` is mandatory |
| `node/testPlan` | The name or ID of the Test Plan to search the Test Suite in, e.g. `My Plan` or `#1234`. (Recommended) | not specified |
| `levels` | For type `levels`: The level specifications. See the [`levels` type description](<https://docs.specsolutions.eu/specsync/features/common-synchronization-features/synchronizing-test-case-hierarchies.md#the-levels-hierarchy-type>) for details. | mandatory if `type` is `levels` |
| `levels[]/condition` | A [local test case condition](<https://docs.specsolutions.eu/specsync/features/general-features/local-test-case-conditions.md>) of scenarios that should be included to the level with a wildcard (e.g. `@area:*`, `@task-*-ready`). | either `condition` or `conditionalName` is mandatory |
| `levels[]/name` | The name pattern for the node. The placeholders `{1}`, `{2}`, etc can be used to refer to the individual wildcard matches in the condition. | `'{1}'` |
| `levels[]/conditionalName` | A 'switch'-like key-value pair of tag expressions to node names. A special key `otherwise` can be used as last to match all other cases. See [Customize node name](<https://docs.specsolutions.eu/specsync/features/common-synchronization-features/synchronizing-test-case-hierarchies.md#customize-node-name>) for details. | either `condition` or `conditionalName` is mandatory |
| `levels[]/conditionalName/otherwise` | The name that is used when none of the other conditions are satisfied. It has to be the last one. | not specified |
| `levels[]/onNotMatching` | How to handle local test cases that do not match the condition. See [Handling non-matching levels](<https://docs.specsolutions.eu/specsync/features/common-synchronization-features/synchronizing-test-case-hierarchies.md#handling-non-matching-levels>) for details. Possible values: `default`, `ignore`, `skipLevel`, `includeToParent`, `customName`. | `ignore` for top level, `skipLevel` for others |
| `levels[]/nameForNotMatching` | For `onNotMatching` set to `customName`: specifies the node name (e.g. `Others`). Mandatory in this case. | not specified |
| `tagPrefix` | For type `tag`: Specifies the tag prefix that specifies the hierarchy path (e.g. `suite`). The configured tag prefix separators (by default `:`) can be used with tags, e.g. `@suite:Pricing/Automated`. See the [`tag` type description](<https://docs.specsolutions.eu/specsync/features/common-synchronization-features/synchronizing-test-case-hierarchies.md#the-tag-hierarchy-type>) for details. | mandatory if `type` is `tag` |
| `disableUnderscoreTransformation` | For type `levels` and `tag`: When it is set to true, it disables the automatic transformation of `_` characters to spaces in matched node names. | `false` |

-
