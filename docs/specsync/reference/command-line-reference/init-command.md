# init

Initializes SpecSync configuration by creating a `specsync.json` configuration file based on the settings provided for the interactive questions asked by the command.

During the execution of the command, the basic configuration settings (project URL and authorization settings) can be specified. The init command verifies the connection to the Azure DevOps project specified to avoid common authentication issues.

In case of [Personal Access Token (PAT) authentication](<https://docs.specsolutions.eu/specsync/features/general-features/server-authentication-options.md>), the command also offers you to save the authentication details to the user-specific configuration file, so that the credentials are not included in the project configuration.

See [Configuration wizards](<https://docs.specsolutions.eu/specsync/features/general-features/configuration-wizards.md>) for more information about the command.

## Options

| Option | Description | Default |
| :--- | :--- | :--- |
| `-p`, `--projectUrl` \<PROJECT‑URL\> | The project URL of the Azure DevOps project. | interactive prompt |
| `-c`, `--config` \<CONFIG‑FILE\> | The full path or the folder of the configuration file being created. | `specsync.json` file in the current folder |
| `--ignoreCertificateErrorsForThumbprint` \<THUMBPRINT\> | The thumbprint of the server certificate that should be treated as trusted. It is recommended to install trusted certificates on the operating system instead of using this setting. See the related [Troubleshooting entry](<https://docs.specsolutions.eu/specsync/contact/troubleshooting.md#authentication-ssl-error-the-remote-certificate-is-invalid-according-to-the-validation-procedure.-wh>) for details. | SSL is verified by the OS |
| `-v`, `--verbose` | If specified, diagnostic information will be added to the output. Overrides `toolSettings/outputLevel` setting of the configuration file. | not specified |
| `--zeroExitCodeForWarnings` | If specified, the command line tool will terminate with 0 exit code even in case of warnings. | not specified |
| `--forceExitCode` | If specified, the command line tool will terminate with non zero exit code for errors and warnings when executed on Azure DevOps pipeline. See [Synchronizing test cases from build](<https://docs.specsolutions.eu/specsync/important-concepts/synchronizing-test-cases-from-build.md>) for details. | not specified |
| `--treatWarningsAsErrors` | If specified, SpecSync will treat warnings as errors and fail the command when warnings occur. This provides greater security and ensures that warnings are addressed. Overrides `toolSettings/treatWarningsAsErrors` setting of the configuration file. | not specified |

## Examples

Initialize configuration by specifying all settings interactively:

```text
dotnet specsync init
```

Initialize configuration for a specific project:

```text
dotnet specsync init -p https://specsyncdemo.visualstudio.com/MyCalculator
```

-
