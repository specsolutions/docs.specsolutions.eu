# publishTestResults

This configuration section contains settings related to publishing test results.

To read more about publishing test results see the [Publishing test result files](<https://docs.specsolutions.eu/specsync/jira/features/test-result-publishing-features/publishing-test-result-files.md>) page. Please also check the [command line reference](<https://docs.specsolutions.eu/specsync/jira/reference/command-line-reference/publish-test-results-command.md>) for the `publish-test-results` command.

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
    "testRunSettings": {
      "description": "Acceptance test results",
      "folder": "/BDD"
    },
    "testResultSettings": {
      "environment": "Staging"
    }
  },
  ...
}
```

## Settings

| Setting | Description | Default |
| --- | --- | --- |
| `testResult` | The test result configuration. |  |
| `testResult/resultFormat` | The format of the test result file. Can also be specified as a command line parameter. Please check the [Compatibility](<https://docs.specsolutions.eu/specsync/jira/reference/compatibility.md#supported-test-result-formats>) page for the supported formats. Invoking the `publish-test-results` command with `?` as format lists all supported formats as well, including the ones of the plugins. Possible values: `trx`, `hiptestJson`, `pythonBehaveXml`, `pythonBehaveJson`, `pyTestBddXml`, `cucumberJavaJUnitXml`, `specFlowNUnitXml`, `specFlowNUnit2Xml`, `reqnrollNUnitXml`, `cypressCucumberJson`, `cucumberJson`, `cucumberJsJUnitXml`, `jestCucumberXml`, `cucumberJavaSurefireXml`, `cucumberMessagesNdjson`. | `trx` |
| `testResult/sources` | The test result (e.g. TRX) files. Can also be specified as a command line parameter. Can be specified with a [command line option](<https://docs.specsolutions.eu/specsync/jira/reference/command-line-reference/publish-test-results-command.md>) as well. |  |
| `testResult/sources[]/value` | The path of the test result file or a folder containing multiple test result files. | mandatory |
| `testResult/sources[]/baseFolder` | The base folder for the test result file. | the folder of the configuration file |
| `treatInconclusiveAs` | Maps the Inconclusive test results. Some test execution frameworks report skipped scenarios as Inconclusive, so they should be mapped to another value, e.g. `NotExecuted`. Possible values: `Error`, `Failed`, `Timeout`, `Aborted`, `Inconclusive`, `PassedButRunAborted`, `NotRunnable`, `NotExecuted`, `Disconnected`, `Warning`, `Passed`, `Completed`, `InProgress`, `Pending`, `NotApplicable`, `NotImpacted`. | not mapped |
| `publishEmptyResults` | Publishes test results even if no matching results found. | `false` |
| `publishAttachmentsForPassingTests` | Specifies whether attachments of passing tests should be published. `all`: both file attachments and test output are published; `files`: only file attachments are published; `none`: no attachments are published. The attachments of failing tests are always published. Possible values: `none`, `all`, `files`. | `files` |
| `includeNotExecutedTests` | Includes test results that are not executed (outcomes `NotExecuted`, `NotApplicable`, `NotRunnable`, `NotImpacted`). | `false` |
| `flakyTestOutcome` | Specifies how to handle the outcome of flaky tests (tests that were rerun multiple times and at least one attempt failed). `lastAttemptOutcome`: uses the outcome of the last attempt; `failed`: treats any flaky test as failed. For more details, see the [Detecting test reruns and flaky tests](<https://docs.specsolutions.eu/specsync/jira/features/test-result-publishing-features/publishing-test-result-files.md#detecting-test-reruns-and-flaky-tests>) section. Possible values: `lastAttemptOutcome`, `failed`. | `lastAttemptOutcome` |
| `onTestPointMissing` | Specifies the behavior for the case when a Test Case result has been found, but the Test Case is not included in the target for publishing results. Possible values: `skipTestResult`, `warning`, `error`. | `warning` |
| `testRunSettings` | Specifies additional settings for the created test run. The values can contain placeholders. See [Setting placeholders](<#setting-placeholders>) for the possible placeholders. |  |
| `testRunSettings/name` | In Zephyr Scale, it sets the Test Cycle name. | not specified |
| `testRunSettings/description` | In Zephyr Scale, it sets the Test Cycle description. | not specified |
| `testRunSettings/iteration` | In Zephyr Scale, it sets the Test Cycle iteration. | not specified |
| `testRunSettings/folder` | In Zephyr Scale, it sets the Test Cycle folder. | not specified |
| `testRunSettings/version` | In Zephyr Scale, it sets the Test Cycle version. | not specified |
| `testResultSettings` | Specifies additional settings for the created test results. The values can contain placeholders. See [Setting placeholders](<#setting-placeholders>) for the possible placeholders. |  |
| `testResultSettings/comment` | In Zephyr Scale, it sets the test result comment. | not specified |
| `testResultSettings/environment` | In Zephyr Scale, it sets the test result environment. | not specified |
| `testResultSettings/iteration` | In Zephyr Scale, it sets the test result iteration. | not specified |
| `testResultSettings/version` | In Zephyr Scale, it sets the test result version. | not specified |

## Setting Placeholders

| Placeholder | Description |
| --- | --- |
| `{br}` | a new line |
| `{env:ENVIRONMENT_VARIABLE_NAME}` | The content of the environment variable specified (`ENVIRONMENT_VARIABLE_NAME` in this example) |

-
- [publish-test-results](<https://docs.specsolutions.eu/specsync/jira/reference/command-line-reference/publish-test-results-command.md>)
