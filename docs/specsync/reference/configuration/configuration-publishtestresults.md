# publishTestResults

This configuration section contains settings related to publishing test results.

To read more about publishing test results see the [Publishing test result files](<https://docs.specsolutions.eu/specsync/features/test-result-publishing-features/publishing-test-result-files.md>) page. Please also check the [command line reference](<https://docs.specsolutions.eu/specsync/reference/command-line-reference/publish-test-results-command.md>) for the `publish-test-results` command.

The following example shows the most common options within this section.

```javascript
{
  ...
  "publishTestResults": {
    "testResult": {
      "sources": [
        {
          "value": "test-result.trx"
        }
      ]
    },
    "treatInconclusiveAs": "Failed",
    "flakyTestOutcome": "lastAttemptOutcome",    
    "testConfiguration": {
      "name": "Windows 10"
    },
    "testRunSettings": {
      "name": "Acceptance test results"
    },
    "testResultSettings": {
      "comment": "BDD results"
    }
  },
  ...
}
```

## Settings

| Setting | Description | Default |
| --- | --- | --- |
| `testConfiguration` | Specifies a test configuration within the Azure DevOps project as a target configuration for publishing test results. Can be overridden with a [command line option](<https://docs.specsolutions.eu/specsync/reference/command-line-reference/publish-test-results-command.md>). | uses the single Test Configuration assigned to the Test Suite |
| `testConfiguration/name` | The name of the test configuration. Cannot be used with `id`. | either `name` or `id` is mandatory |
| `testConfiguration/id` | The ID of the test configuration. Cannot be used with `name`. | either `name` or `id` is mandatory |
| `testResult` | The test result configuration. |  |
| `testResult/resultFormat` | The format of the test result file. Can also be specified as a command line parameter. Please check the [Compatibility](<https://docs.specsolutions.eu/specsync/reference/compatibility.md#supported-test-result-formats>) page for the supported formats. Invoking the `publish-test-results` command with `?` as format lists all supported formats as well, including the ones of the plugins. Possible values: `trx`, `hiptestJson`, `pythonBehaveXml`, `pythonBehaveJson`, `pyTestBddXml`, `cucumberJavaJUnitXml`, `specFlowNUnitXml`, `specFlowNUnit2Xml`, `reqnrollNUnitXml`, `cypressCucumberJson`, `cucumberJson`, `cucumberJsJUnitXml`, `jestCucumberXml`, `cucumberJavaSurefireXml`, `cucumberMessagesNdjson`, `testRunTrx`. | `trx` |
| `testResult/sources` | The test result (e.g. TRX) files. Can also be specified as a command line parameter. Can be specified with a [command line option](<https://docs.specsolutions.eu/specsync/reference/command-line-reference/publish-test-results-command.md>) as well. |  |
| `testResult/sources[]/value` | The path of the test result file or a folder containing multiple test result files. | mandatory |
| `testResult/sources[]/baseFolder` | The base folder for the test result file. | the folder of the configuration file |
| `treatInconclusiveAs` | Maps the Inconclusive test results. Some test execution frameworks report skipped scenarios as Inconclusive, so they should be mapped to another value, e.g. `NotExecuted`. Possible values: `Error`, `Failed`, `Timeout`, `Aborted`, `Inconclusive`, `PassedButRunAborted`, `NotRunnable`, `NotExecuted`, `Disconnected`, `Warning`, `Passed`, `Completed`, `InProgress`, `Pending`, `NotApplicable`, `NotImpacted`. | not mapped |
| `publishEmptyResults` | Publishes test results even if no matching results found. | `false` |
| `publishAttachmentsForPassingTests` | Specifies whether attachments of passing tests should be published. `all`: both file attachments and test output are published; `files`: only file attachments are published; `none`: no attachments are published. The attachments of failing tests are always published. Possible values: `none`, `all`, `files`. | `files` |
| `includeNotExecutedTests` | Includes test results that are not executed (outcomes `NotExecuted`, `NotApplicable`, `NotRunnable`, `NotImpacted`). | `false` |
| `flakyTestOutcome` | Specifies how to handle the outcome of flaky tests (tests that were rerun multiple times and at least one attempt failed). `lastAttemptOutcome`: uses the outcome of the last attempt; `failed`: treats any flaky test as failed. For more details, see the [Detecting test reruns and flaky tests](<https://docs.specsolutions.eu/specsync/features/test-result-publishing-features/publishing-test-result-files.md#detecting-test-reruns-and-flaky-tests>) section. Possible values: `lastAttemptOutcome`, `failed`. | `lastAttemptOutcome` |
| `onTestPointMissing` | Specifies the behavior for the case when a Test Case result has been found, but the Test Case is not included in the target Test Suite for publishing results. Possible values: `skipTestResult`, `warning`, `error`. | `warning` |
| `testRunSettings` | Specifies additional settings for the created test run. The values can contain placeholders. See [Setting placeholders](<#setting-placeholders>) for the possible placeholders. |  |
| `testRunSettings/name` | The name of the created Test Run. | load from test result file |
| `testRunSettings/comment` | The comment of the created Test Run. | empty |
| `testRunSettings/runType` | Sets the run type of the created Test Run. Possible values: `manual`, `automated`. | `automated` when `synchronization/automation/enabled` is `true` |
| `testResultSettings` | Specifies additional settings for the created test results. The values can contain placeholders. See [Setting placeholders](<#setting-placeholders>) for the possible placeholders. |  |
| `testResultSettings/comment` | The comment added to the individual test results within the created Test Run. | empty |
| `testSuite` | Specifies a Test Suite within the Azure DevOps project to publish the test results for. |  |
| `testSuite/titleSearch` | The title of the Test Suite to search for. Cannot be used with `path` or `id`. For suites with non-unique names, please use the `id` or `path` setting. | either `path`, `titleSearch` or `id` is mandatory |
| `testSuite/id` | The ID of the Test Suite. Cannot be used with `path` or `titleSearch`. | either `path`, `titleSearch` or `id` is mandatory |
| `testSuite/path` | The path of the Test Suite within the Test Plan, separated by `/`, e.g. `Suite 1/Suite 2`. The value `/` refers to the root Test Suite of the Test Plan. Cannot be used with `titleSearch` or `id`. | either `path`, `titleSearch` or `id` is mandatory |
| `testSuite/testPlan` | The name or ID of the Test Plan to search the Test Suite in, e.g. `My Plan` or `#1234`. (Recommended) | not specified |
| `hierarchies` | The names of the Test Case hierarchies (see `hierarchies`) to publish the test results for. Use `default` for the unnamed hierarchy. See [Synchronizing Test Case hierarchies](<https://docs.specsolutions.eu/specsync/features/common-synchronization-features/synchronizing-test-case-hierarchies.md>) for details. |  |

## Setting Placeholders

| Placeholder | Description |
| --- | --- |
| `{br}` | a new line |
| `{env:ENVIRONMENT_VARIABLE_NAME}` | The content of the environment variable specified (`ENVIRONMENT_VARIABLE_NAME` in this example) |
| `{testrun-id}` | The ID of the created Test Run |
| `{testrun-url}` | The URL of the created Test Run |

-
- [publish-test-results](<https://docs.specsolutions.eu/specsync/reference/command-line-reference/publish-test-results-command.md>)
