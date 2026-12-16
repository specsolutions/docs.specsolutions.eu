# specFlow

This configuration section contains settings related to synchronizing SpecFlow projects. These settings are only required for old SpecFlow versions and for [synchronizing automated test cases](<https://docs.specsolutions.eu/specsync/important-concepts/synchronizing-automated-test-cases.md>).

The following example shows the available options within this section.

```javascript
{
  ...
  "specFlow": {
    "scenarioOutlineAutomationWrappers": "iterateThroughExamples",
    "wrapperMethodPrefix": "_SpecSyncWrapper_",
    "wrapperMethodCategory": "SpecSyncWrapper"
  },
  ...
}
```

## Settings

| Setting | Description | Default |
| --- | --- | --- |
| `scenarioOutlineAutomationWrappers` | Specifies how automation wrapper methods should be generated for synchronizing scenario outlines to automated test cases. `iterateThroughExamples`: the generated wrapper method iterates through the examples and runs the test for each. A failure of an iteration does not block the remaining iterations. Running the test cases through this wrapper in Azure DevOps generates a single entry in the report, but the details of the entry contain all executed data sets. `useTestCaseData`: the generated wrapper method loads the test data for the iterations from the test case. Running the test cases through this wrapper in Azure DevOps generates a detailed report about each iteration, but it cannot be executed locally and also does not work from an Azure DevOps pipeline build. See the [related section](<https://docs.specsolutions.eu/specsync/features/test-result-publishing-features/support-for-azure-devops-test-plan-test-suite-based-test-execution.md#use-testcase-data-for-scenario-outline-examples-for-legacy-mstest-v1-projects>) for details. Possible values: `none`, `iterateThroughExamples`, `useTestCaseData`. | `iterateThroughExamples` |
| `wrapperMethodPrefix` | The method prefix to be used for the generated automation wrapper methods. | `_SpecSyncWrapper_` |
| `wrapperMethodCategory` | The test category (trait) to be added for the generated automation wrapper methods. | `SpecSyncWrapper` |

-
