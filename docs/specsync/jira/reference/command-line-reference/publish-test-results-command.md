# publish-test-results

Publishes local test results to Jira server as a Test Run, where the results are connected to the synchronized test cases and optionally to a build.

To read more about publishing test results see the [Publishing test result files](<https://docs.specsolutions.eu/specsync/jira/features/test-result-publishing-features/publishing-test-result-files.md>) page. Please also check the related [configuration file reference](<https://docs.specsolutions.eu/specsync/jira/reference/configuration/configuration-publishtestresults.md>) for the `publish-test-results` command.

## Options

In addition the the options listed here, all [common command line options](<https://docs.specsolutions.eu/specsync/jira/reference/command-line-reference.md#common-command-line-options>) can also be used.

| Option | Description | Default |
| :--- | :--- | :--- |
| `-r`, `--testResult` \<TEST‑RESULT‑FILE\> | The file path of the test result (.trx, .xml or .json) file to publish. This option can be used multiple times or as one option separated by `;`. It can also be a folder that contains multiple test result files. Wildcards are supported using the [glob pattern](<https://speclink.me/specsync-glob>) syntax. | use from config file |
| `-f`, `--testResultFormat` \<FORMAT\> | The file format of the file to publish (use `?` to list possible formats). Please check the [Compatibility](<https://docs.specsolutions.eu/specsync/jira/reference/compatibility.md#supported-test-result-formats>) page for supported formats. | use from config file or detect automatically |
| `--attachFile` \<FILE\> | The path of a file that should be attached to the test run additionally (e.g. `error1.png`). This option can be used multiple times or as one option separated by `;`. Wildcards are currently not supported. | only the test result file is attached |
| `--runName` \<RUN‑NAME\> | The name of the test run to be created. Can also be used as `--testRunSetting "name=value"`. The value can contain [placeholders](<https://docs.specsolutions.eu/specsync/jira/reference/configuration/configuration-publishtestresults.md#setting-placeholders>). | get from test result file |
| `--runComment` \<COMMENT\> | The comment or description field of the test run to be created. Can also be used as `--testRunSetting "comment=value"`. The value can contain [placeholders](<https://docs.specsolutions.eu/specsync/jira/reference/configuration/configuration-publishtestresults.md#setting-placeholders>). | not specified |
| `--testResultComment` \<COMMENT\> | The comment added to the individual test results within the created test run. Can also be used as `--testResultSetting "comment=value"`. Useful if the individual test results are typically browsed not through the test run. The value can contain [placeholders](<https://docs.specsolutions.eu/specsync/jira/reference/configuration/configuration-publishtestresults.md#setting-placeholders>). | not specified |
| `--testRunSetting` \<SETTING\> | Can be used to specify additional settings for the test run to be created, in `setting=value` format, e.g. `--testRunSetting "iteration=Iteration 1"`. For Zephyr Scale Test Cycles you can specify `name`, `description`, `iteration`, `version` and `folder`. This option can be used multiple times or as one option separated by `;`. The value can contain [placeholders](<https://docs.specsolutions.eu/specsync/jira/reference/configuration/configuration-publishtestresults.md#setting-placeholders>). | use from config file or defaults |
| `--testResultSetting` \<SETTING\> | Can be used to specify additional settings for the individual test results, in `setting=value` format, e.g. `--testResultSetting "environment=Chrome"`. For Zephyr Scale test results you can specify `comment` and `environment`. This option can be used multiple times or as one option separated by `;`. The value can contain [placeholders](<https://docs.specsolutions.eu/specsync/jira/reference/configuration/configuration-publishtestresults.md#setting-placeholders>). | use from config file or defaults |
| `--filter` \<CONDITION\> | A local test case condition of local test cases that should be included in the current operation (e.g. `@current_sprint and @done` or `$name = "My scenario"`). See [Local test case conditions](<https://docs.specsolutions.eu/specsync/jira/features/general-features/local-test-case-conditions.md>) and [Filters and scopes](<https://docs.specsolutions.eu/specsync/jira/important-concepts/filters-and-scopes.md>) for details. | not filtered |
| `--sourceFileFilter` \<CONDITION\> | An expression of source file patterns that should be included in the current operation (e.g. `Folder1/**/*.feature`). The source file patterns are [glob patterns](<https://speclink.me/specsync-glob>). See [Filters and scopes](<https://docs.specsolutions.eu/specsync/jira/important-concepts/filters-and-scopes.md>) for details. | not filtered by source file |

## Examples

Publishes a test result file `result.trx` to Jira:

```text
dotnet specsync publish-test-results --testResult result.trx
```

Publishes a test result file produced by Cucumber Java JUnit execution:

```text
dotnet specsync publish-test-results --testResult cucumber-result.xml --testResultFormat CucumberJavaJUnitXml
```

Publishes test results to Jira with Zephyr Scale and set Test Cycle folder and result environment.

```text
dotnet specsync publish-test-results -r result.trx --testRunSetting "folder=/MyFolder" --testResultSetting "environment=Chrome"
```

-
- [publishTestResults](<https://docs.specsolutions.eu/specsync/jira/reference/configuration/configuration-publishtestresults.md>)
