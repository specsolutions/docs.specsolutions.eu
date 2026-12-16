# upgrade

Upgrades the SpecSync configuration file after a SpecSync version upgrade.

The command performs upgrades the configuration simple changes (e.g. renamed settings) automatically and provides options to configure optional features as well that have been introduced with the new version.

The `upgrade` command only modifies the configuration file but it does not change anything in the Jira. So you can perform the `upgrade` command safely and review the changes in the configuration file manually before performing a synchronization.

> [!TIP]
>
> You do not have to configure all optional feature with the `upgrade` command in one step. You can of course configure these features also manually by modifying the configuration file, but you can also re-run the `upgrade` command later to configure these.

See [Configuration wizards](<https://docs.specsolutions.eu/specsync/jira/features/general-features/configuration-wizards.md>) for more information about the command.

## Options

| Option | Description | Default |
| :--- | :--- | :--- |
| `-c`, `--config` \<CONFIG‑FILE\> | The full path or the folder of the configuration file to process. | `specsync.json` file in the current folder |
| `-v`, `--verbose` | If specified, diagnostic information will be added to the output. Overrides `toolSettings/outputLevel` setting of the configuration file. | not specified |
| `--zeroExitCodeForWarnings` | If specified, the command line tool will terminate with 0 exit code even in case of warnings. | not specified |
| `--forceExitCode` | If specified, the command line tool will terminate with non zero exit code for errors and warnings when executed on Azure DevOps pipeline. See [Synchronizing test cases from build](<https://docs.specsolutions.eu/specsync/jira/important-concepts/synchronizing-test-cases-from-build.md>) for details. | not specified |
| `--treatWarningsAsErrors` | If specified, SpecSync will treat warnings as errors and fail the command when warnings occur. This provides greater security and ensures that warnings are addressed. Overrides `toolSettings/treatWarningsAsErrors` setting of the configuration file. | not specified |

## Examples

Upgrade configuration by specifying all settings interactively:

```text
dotnet specsync upgrade
```

Upgrade configuration of a specific configuration file

```text
dotnet specsync upgrade -c my-specsync-config.json
```

-
