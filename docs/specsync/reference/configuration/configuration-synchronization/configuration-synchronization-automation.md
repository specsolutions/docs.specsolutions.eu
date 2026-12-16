# automation

This configuration section contains settings to configure synchronizing automated test cases.

Read more about synchronizing automated test cases in the [Synchronizing automated test cases](<https://docs.specsolutions.eu/specsync/important-concepts/synchronizing-automated-test-cases.md>) concept description.

The following example shows the available options within this sub-section.

```javascript
{
  ...
  "synchronization": {
    ...
    "automation": {
      "enabled": true,
      "condition": "not @manual",
      "testExecutionStrategy": "assemblyBasedExecution",
      "automatedTestType": "BDD tests",
      "automatedTestStorage": "MyProject.dll"
    },
    ...
  },
  ...
}
```

> [!NOTE]
>
> After changing the `condition` setting of the automation configuration, you need to perform the push command with an additional `--force` setting otherwise the existing Test Cases will not be updated until the next change of their scenario. Using the `--force` setting is only required once.

## Settings

| Setting | Description | Default |
| --- | --- | --- |
| `enabled` | Specifies whether SpecSync should attempt to create automated test cases. See [Synchronizing automated test cases](<https://docs.specsolutions.eu/specsync/important-concepts/synchronizing-automated-test-cases.md>) for the preconditions. | `false` |
| `condition` | A [local test case condition](<https://docs.specsolutions.eu/specsync/features/general-features/local-test-case-conditions.md>) of scenarios that should be included for automation (e.g. `not @manual or @automated`). After changing this setting, you need to use the `--force` option once to update existing Test Cases. See the note above. | all test cases synchronized as automated |
| `automatedTestType` | Specifies the value to be used in the `Automated test type` field of the Test Case. | uses a strategy-dependent default value |
| `automatedTestStorage` | Specifies the value to be used in the `Automated test storage` field of the Test Case. | uses a strategy-dependent default value |
| `testExecutionStrategy` | Specifies the test execution strategy for the automated test cases. See [Synchronizing automated test cases](<https://docs.specsolutions.eu/specsync/important-concepts/synchronizing-automated-test-cases.md>) for details about the execution strategies. The `assemblyBasedExecution` strategy can be used to document that the tests are executed by running them from .NET assemblies. The `custom` strategy can be used for non .NET projects. The options `testSuiteBasedExecution` and `testSuiteBasedExecutionWithScenarioOutlineWrappers` should only be used for suite based execution. See [Support for Azure DevOps Test Plan / Test Suite based test execution](<https://docs.specsolutions.eu/specsync/features/test-result-publishing-features/support-for-azure-devops-test-plan-test-suite-based-test-execution.md>) for details. Possible values: `testSuiteBasedExecution`, `testSuiteBasedExecutionWithScenarioOutlineWrappers`, `assemblyBasedExecution`, `custom`. | `assemblyBasedExecution` for .NET projects, `custom` for others |

-
-
