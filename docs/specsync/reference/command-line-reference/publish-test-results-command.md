# publish-test-results

Publishes local test results to Azure DevOps server as a Test Run, where the results are connected to the synchronized test cases and optionally to a build.

To read more about publishing test results see the [Publishing test result files](<https://docs.specsolutions.eu/specsync/features/test-result-publishing-features/publishing-test-result-files.md>) page. Please also check the related [configuration file reference](<https://docs.specsolutions.eu/specsync/reference/configuration/configuration-publishtestresults.md>) for the `publish-test-results` command.

See more details about the command in the "Assembly based execution strategy" section of the [Synchronizing automated test cases](<https://docs.specsolutions.eu/specsync/important-concepts/synchronizing-automated-test-cases.md>) article.

## Options

In addition the the options listed here, all [common command line options](<https://docs.specsolutions.eu/specsync/reference/command-line-reference.md#common-command-line-options>) can also be used.

| Option | Description | Default |
| :--- | :--- | :--- |
| `-r`, `--testResult` \<TEST‑RESULT‑FILE\> | The file path of the test result (.trx, .xml or .json) file to publish. This option can be used multiple times or as one option separated by `;`. It can also be a folder that contains multiple test result files. Wildcards are supported using the [glob pattern](<https://speclink.me/specsync-glob>) syntax. | use from config file |
| `-f`, `--testResultFormat` \<FORMAT\> | The file format of the file to publish (use `?` to list possible formats). Please check the [Compatibility](<https://docs.specsolutions.eu/specsync/reference/compatibility.md#supported-test-result-formats>) page for supported formats. | use from config file or detect automatically |
| `--attachFile` \<FILE\> | The path of a file that should be attached to the test run additionally (e.g. `error1.png`). This option can be used multiple times or as one option separated by `;`. Wildcards are currently not supported. | only the test result file is attached |
| `--runName` \<RUN‑NAME\> | The name of the test run to be created. Can also be used as `--testRunSetting "name=value"`. The value can contain [placeholders](<https://docs.specsolutions.eu/specsync/reference/configuration/configuration-publishtestresults.md#setting-placeholders>). | get from test result file |
| `--runComment` \<COMMENT\> | The comment or description field of the test run to be created. Can also be used as `--testRunSetting "comment=value"`. The value can contain [placeholders](<https://docs.specsolutions.eu/specsync/reference/configuration/configuration-publishtestresults.md#setting-placeholders>). | not specified |
| `--testResultComment` \<COMMENT\> | The comment added to the individual test results within the created test run. Can also be used as `--testResultSetting "comment=value"`. Useful if the individual test results are typically browsed not through the test run. The value can contain [placeholders](<https://docs.specsolutions.eu/specsync/reference/configuration/configuration-publishtestresults.md#setting-placeholders>). | not specified |
| `--testRunSetting` \<SETTING\> | Can be used to specify additional settings for the test run to be created, in `setting=value` format, e.g. `--testRunSetting "comment=Manual run"`. For Azure DevOps you can specify `name`, `comment`, `runType`, `buildId`, `buildNumber`, `buildFlavor`, `buildPlatform`. This option can be used multiple times or as one option separated by `;`. The build ID is a numeric ID of the build (e.g. `345`) and the build number is the configured build number (e.g. `20200119.1`). The value can contain [placeholders](<https://docs.specsolutions.eu/specsync/reference/configuration/configuration-publishtestresults.md#setting-placeholders>). | use from config file or defaults |
| `--testResultSetting` \<SETTING\> | Can be used to specify additional settings for the individual test results, in `setting=value` format, e.g. `--testResultSetting "comment=Manual run"`. For Azure DevOps test results you can specify `comment`. This option can be used multiple times or as one option separated by `;`. The value can contain [placeholders](<https://docs.specsolutions.eu/specsync/reference/configuration/configuration-publishtestresults.md#setting-placeholders>). | use from config file or defaults |
| `-c`, `--testConfiguration` \<TEST‑CONFIG\> | The Azure DevOps test configuration name or ID to publish the results for. For specifying an ID, use `#1234` format. | use from config file or detect automatically |
| `--disablePipelineAssociation` | If specified, the published test results will not be associated to the build or release pipeline. This is useful if the Azure DevOps project of the build is different to the project of the Test Cases. See [Troubleshooting entry](<https://docs.specsolutions.eu/specsync/contact/troubleshooting.md#pipeline-not-found>) for details. | not specified |
| `--testSuite` \<TEST‑SUITE\> | A test suite name or ID to publish the test results to. For specifying an ID, use `#1234` format. (e.g. `My Suite` or `#1234`) | use from config file |
| `--testPlan` \<TEST‑PLAN\> | The name or the ID of the test plan to search the test suite in. For specifying an ID, use `#1234` format. (e.g. `My Plan` or `#1234`) | all test plans are scanned through |
| `--hierarchy` \<HIERARCHY\> | A name of a hierarchy to publish the test results to. This option can be used multiple times or as one option separated by `;`. Use `default` for the unnamed hierarchy. See [Synchronizing Test Case hierarchies](<https://docs.specsolutions.eu/specsync/features/common-synchronization-features/synchronizing-test-case-hierarchies.md>) for details. | use from config file |
| `--filter` \<CONDITION\> | A local test case condition of local test cases that should be included in the current operation (e.g. `@current_sprint and @done` or `$name = "My scenario"`). See [Local test case conditions](<https://docs.specsolutions.eu/specsync/features/general-features/local-test-case-conditions.md>) and [Filters and scopes](<https://docs.specsolutions.eu/specsync/important-concepts/filters-and-scopes.md>) for details. | not filtered |
| `--sourceFileFilter` \<CONDITION\> | An expression of source file patterns that should be included in the current operation (e.g. `Folder1/**/*.feature`). The source file patterns are [glob patterns](<https://speclink.me/specsync-glob>). See [Filters and scopes](<https://docs.specsolutions.eu/specsync/important-concepts/filters-and-scopes.md>) for details. | not filtered by source file |

## Examples

Publishes a test result file `result.trx` to Azure DevOps:

```text
dotnet specsync publish-test-results --testResult result.trx
```

Publishes a test result file produced by Cucumber Java JUnit execution:

```text
dotnet specsync publish-test-results --testResult cucumber-result.xml --testResultFormat CucumberJavaJUnitXml
```

Publishes a test result file `result.trx` to Azure DevOps to the configured Test Suite for the Test Configuration `Windows 10`:

```text
dotnet specsync publish-test-results --testResult result.trx --testConfiguration "Windows 10"
```

Publishes test results to a specific Test Suite, where the Test Cases related to the executed scenarios are included. Test Plan ID is also specified for better performance.

```text
dotnet specsync publish-test-results --testPlan "My Plan" --testSuite "Ordering Tests" --testResult result.trx --testConfiguration "Windows 10"
```

-
- [publishTestResults](<https://docs.specsolutions.eu/specsync/reference/configuration/configuration-publishtestresults.md>)
