# Command line reference

SpecSync functions are provided through the command line tool. To use the command line tool open a command window or bash shell and run SpecSync followed by a command and appropriate options. The options and further configuration have to be specified in a [SpecSync configuration file](<https://docs.specsolutions.eu/specsync/reference/configuration.md>) (by default `specsync.json`). The SpecSync command line tool is normally invoked from the folder where the configuration file of the project is saved.

Running SpecSync might require you to use different executable depending on the installation.

- `dotnet specsync <COMMAND> [options]` — when SpecSync is installed as a platform independent .NET tool (recommended)
- `SpecSync4AzureDevOps.exe <COMMAND> [options]` — when you use the .NET Console App (SpecSync.AzureDevOps.Console NuGet package) or the native binaries on Windows
- `SpecSync4AzureDevOps <COMMAND> [options]` — when you use the native binaries for Linux or MacOS

The available commands and the options are the same for all usage, please check the [Installation & Usage](<https://docs.specsolutions.eu/specsync/installation.md>) page for further information about usage options. In the command line reference we generally use the .NET tool usage syntax.

### Exit Codes

The command line tool terminated with a specific exit code depending on the execution result.

| Exit Code | Description |
| :--- | :--- |
| 0 | Completed |
| 5 | Warnings (use `--zeroExitCodeForWarnings` to use zero exit code) |
| 10-19 | Failed with an error. The specific error code within this range indicates the type of error encountered. |
| 90 | Failed with an unhandled error |
| 100 | Failed with a configuration error |

### Examples

Invoking the following command displays SpecSync version.

```text
dotnet specsync version
```

> [!NOTE]
>
> *SpecSync collects error diagnostics and usage statistics. Neither user nor machine names, nor Azure DevOps URLs, nor test case & other work item names nor IDs are collected. This can be disabled with the* `--disableStats` *parameter; the information needed for the verification of the subscription usage is still sent. See the [Privacy Notice for SpecSync](<https://content.specsolutions.eu/specsync/SpecSync-Privacy-Notice.pdf>) for details.*

## Commands

| Command | Description |
| :--- | :--- |
| [init](<https://docs.specsolutions.eu/specsync/reference/command-line-reference/init-command.md>) | Initializes SpecSync configuration |
| [upgrade](<https://docs.specsolutions.eu/specsync/reference/command-line-reference/upgrade-command.md>) | Upgrades SpecSync configuration after a SpecSync version upgrade |
| [push](<https://docs.specsolutions.eu/specsync/reference/command-line-reference/push-command.md>) | Pushes changes of the scenarios on the local repository to the Azure DevOps server. This includes linking of new scenarios to new test cases (link) and updating test cases of linked scenarios (update). |
| [pull](<https://docs.specsolutions.eu/specsync/reference/command-line-reference/pull-command.md>) | Pulls changes from Azure DevOps server to the local repository. This by default includes creation of new scenarios from unlinked test cases (create) and changing scenarios of linked test cases (change). |
| [publish-test-results](<https://docs.specsolutions.eu/specsync/reference/command-line-reference/publish-test-results-command.md>) | Publishes local test results to Azure DevOps server. |
| [re-link](<https://docs.specsolutions.eu/specsync/reference/command-line-reference/re-link-command.md>) | Re-links scenarios (local test cases) to cloned Test Cases in Azure DevOps. |
| help | Displays help information or help for a command. |
| version | Displays SpecSync version and license information. |

## Common command line options

The following command line options are available for all commands that require established configuration (`push`, `pull`, `publish-test-results`).

| Option | Description | Default |
| :--- | :--- | :--- |
| \<CONFIG‑FILE\> | The path of the SpecSync configuration file, absolute path or relative to the current folder, e.g. `MyProject.Specs\specsync.json`. Has to be specified as a last parameter. | `specsync.json` file in the current folder |
| `--user` \<USER‑NAME\> | The Azure DevOps user name or personal access token (PAT), or `?` to force interactive prompt. For `ServicePrincipal` authentication method the application ID is specified here. Overrides `remote/user` setting of the configuration file. See [Azure DevOps authentication options](<https://docs.specsolutions.eu/specsync/features/general-features/server-authentication-options.md>) for details. | use from config file or interactive prompt |
| `--password` \<PASSWORD\> | The password for the Azure DevOps user. For `ServicePrincipal` authentication method the client secret is specified here. Overrides `remote/password` setting of the configuration file. See [Azure DevOps authentication options](<https://docs.specsolutions.eu/specsync/features/general-features/server-authentication-options.md>) for details. | use from config file or interactive prompt |
| `--ignoreCertificateErrorsForThumbprint` \<THUMBPRINT\> | The thumbprint of the server certificate that should be treated as trusted. It is recommended to install trusted certificates on the operating system instead of using this setting. See the related [Troubleshooting entry](<https://docs.specsolutions.eu/specsync/contact/troubleshooting.md#authentication-ssl-error-the-remote-certificate-is-invalid-according-to-the-validation-procedure.-wh>) for details. | SSL is verified by the OS |
| `--dryRun` | If specified, the command will be performed, but no actual change is made either to Azure DevOps or to the local test files (feature files). This option is useful for testing the impact of an operation without making an actual change. | not specified |
| `--license` \<LICENSE‑FILE\> | The license key or the path to the license file (can be relative to the project folder). Overrides `toolSettings/licensePath` or `toolSettings/license` setting of the configuration file. See [Licensing](<https://docs.specsolutions.eu/specsync/licensing.md>) for details. | use from config file or `specsync.lic` |
| `--disableStats` | If specified, SpecSync will not collect error diagnostics and usage statistics. See the [Privacy Notice for SpecSync](<https://content.specsolutions.eu/specsync/SpecSync-Privacy-Notice.pdf>) for details. Overrides `toolSettings/disableStats` setting of the configuration file. | not specified |
| `--log` \<LOG‑FILE\> | If specified, the output will also be saved to a log file. | no log file is written |
| `--configOverride` \<CONFIG‑UPDATE\> | Can be used to override configuration file settings. This option can be used multiple times or as one option separated by `;`. See [Override configuration setting from command line](<#override-configuration-setting-from-command-line>) for details. | no configuration setting overrides |
| `-v`, `--verbose` | If specified, diagnostic information will be added to the output. Overrides `toolSettings/outputLevel` setting of the configuration file. | not specified |
| `--zeroExitCodeForWarnings` | If specified, the command line tool will terminate with 0 exit code even in case of warnings. | not specified |
| `--forceExitCode` | If specified, the command line tool will terminate with non zero exit code for errors and warnings when executed on Azure DevOps pipeline. See [Synchronizing test cases from build](<https://docs.specsolutions.eu/specsync/important-concepts/synchronizing-test-cases-from-build.md>) for details. | not specified |
| `--treatWarningsAsErrors` | If specified, SpecSync will treat warnings as errors and fail the command when warnings occur. This provides greater security and ensures that warnings are addressed. Overrides `toolSettings/treatWarningsAsErrors` setting of the configuration file. | not specified |

## Override configuration setting from command line

With the `--configOverride` option any configuration file setting can be overridden even if there is no dedicated command line option for that. Using this option can be used as a backup solution to handle special cases. As an alternative to this option, you can also consider using [hierarchical configuration files](<https://docs.specsolutions.eu/specsync/features/general-features/hierarchical-configuration-files.md#parent-configuration-files>).

The following example overrides the user name setting in the `remote` configuration section (equivalent to the exposed `--user` option).

```text
dotnet specsync push --configOverride "remote/user=myusername"
```

> [!WARNING]
>
> Most of the configuration settings changes the synchronization behavior and therefore changing them might cause a modification for many Test Cases. Therefore it is generally not recommended to use the `--configOverride` option. Please contact [support](<https://docs.specsolutions.eu/specsync/contact/specsync-support.md>) if you are unsure about how to solve a particular synchronization requirement with SpecSync.

In order to override multiple configuration setting, the `--configOverride` option can be used multiple times or you can specify multiple settings separated by a semicolon (`;`).

The value for the `--configOverride` option is a *configuration setter* that has to follow a certain format: `<path>=<value>`, where

- `<path>` is the path of the configuration setting, e.g. `remote/scope/testSuite/path`. For overriding values of list (array) settings, you can use the following path values:

  - `<array-path>[<index>]` -- overrides a setting at a specific index. E.g. `synchronization/links[0]/tagPrefix` can be used to set or override the `tagPrefix` setting of the first `link` element.
  - `<array-path>[]` -- adds a new element to the end of the list. E.g. `synchronization/links[]/tagPrefix` can be used to add a new link element and set the `tagPrefix` setting.
  - `<array-path>[-<index>]` -- overrides a setting at a specific index backwards (-1 is the last element, -2 is the one before last, etc.). E.g. `synchronization/links[-1]/tagPrefix` can be used to set or override the `tagPrefix` setting of the last `link` element. This setting can also be used in combination with the `[]` syntax. E.g. the following two setting adds a new link elements and sets two settings of it: `synchronization/links[]/tagPrefix=bug;synchronization/links[-1]/relationship=tests`
- `<value>` is the new value of the setting. The option recognizes numbers, booleans (`true`/`false`) and arbitrary strings.

## Options with multiple values

Several command line options support multiple values. These options can be specified in two ways:

- **Multiple option instances** — Specify the option multiple times with different values. This is the recommended approach. For example:

```text
dotnet specsync publish-test-results --testResult result1.trx --testResult result2.trx
```

- **Semicolon-separated values** — Specify multiple values separated by a semicolon (`;`) in a single option instance. For example:

```text
dotnet specsync publish-test-results --testResult "result1.trx;result2.trx"
```

Both approaches are equivalent. Options that support multiple values include: `--testResult` (`-r`), `--diag`, `--attachFile`, and `--hierarchy`.

## Examples

Display SpecSync version:

```text
dotnet specsync version
```

Get help about command line options for `push` command:

```text
dotnet specsync help push
```

Synchronize local changes to Azure DevOps and save execution log to a file `log.txt`:

```text
dotnet specsync push --log log.txt
```
