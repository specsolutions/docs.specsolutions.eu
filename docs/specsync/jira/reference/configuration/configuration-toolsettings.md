# toolSettings

This configuration section contains settings for the synchronization tool.

The following example shows the available options within this section.

```javascript
{
  ...
  "toolSettings": {
    "licensePath": "specsync.lic",
    "disableStats": false,
    "outputLevel": "normal",
    "feedMessages": "all",
    "parentConfig": "specsync-common.json",
    "ignoreParentConfig": false
  }, 
  ...
}
```

## Settings

| Setting | Description | Default |
| --- | --- | --- |
| `licensePath` | Path for the license file. Can contain an absolute or a relative path to the config file folder. It may contain environment variables in `...%MYENV%...` form. Can be overridden by the `--license` [command line option](<https://docs.specsolutions.eu/specsync/jira/reference/command-line-reference.md#common-command-line-options>). See [Licensing](<https://docs.specsolutions.eu/specsync/jira/licensing.md>) for details. This setting is used for license files; use the `license` setting for license keys. | `specsync.lic` |
| `license` | License key. Specified as a text string. It can also be loaded from an environment variable using the `{env:ENV_VAR}` syntax, or SpecSync will automatically load the license key from the `SPECSYNC_LICENSE_KEY` environment variable if available. Can be overridden by the `--license` [command line option](<https://docs.specsolutions.eu/specsync/jira/reference/command-line-reference.md#common-command-line-options>). See [Licensing](<https://docs.specsolutions.eu/specsync/jira/licensing.md>) for details. This setting is used for license keys; use the `licensePath` setting for license files. | attempt to load license file |
| `acceptTemporaryExtensionTermsFor` | The ID of the expired license for which you accept the [temporary license extension terms](<https://docs.specsolutions.eu/specsync/jira/licensing.md#temporary-license-extension>). Allows using an expired Standard or Enterprise license for 30 days after its expiration date while its renewal is pending. The setting can also be loaded from an environment variable using the `{env:ENV_VAR}` syntax. It can be specified in the [user-specific configuration file](<https://docs.specsolutions.eu/specsync/jira/features/general-features/hierarchical-configuration-files.md#user-specific-configuration-files>) as well. See [Licensing](<https://docs.specsolutions.eu/specsync/jira/licensing.md#license-expiration>) for details. | not set |
| `disableStats` | If set to true, SpecSync will not collect error diagnostics and usage statistics. See the [Privacy Notice for SpecSync](<https://content.specsolutions.eu/specsync/SpecSync-Privacy-Notice.pdf>) for details. Can be overridden by the `--disableStats` [command line option](<https://docs.specsolutions.eu/specsync/jira/reference/command-line-reference.md#common-command-line-options>). | `false` |
| `outputLevel` | Set the detail level of error messages and trace information displayed by the tool. Can be overridden by the `--verbose` [command line option](<https://docs.specsolutions.eu/specsync/jira/reference/command-line-reference.md#common-command-line-options>). Possible values: `normal`, `verbose`, `debug`. | `normal` |
| `ignoreParentConfig` | If set to true, SpecSync will not apply the configuration settings of the config files in the parent folders. The user-specific configuration settings are still applied. Cannot be used in the user-specific configuration file. See [Hierarchical configuration files](<https://docs.specsolutions.eu/specsync/jira/features/general-features/hierarchical-configuration-files.md>) for details. | `false` |
| `parentConfig` | Path for the parent config file. Cannot be used in the user-specific configuration file. See [Hierarchical configuration files](<https://docs.specsolutions.eu/specsync/jira/features/general-features/hierarchical-configuration-files.md>) for details. | not specified, the files in the parent folder will be considered |
| [`plugins`](<#plugin-configuration>) | The plugins to be used by SpecSync. See [SpecSync Plugins](<https://docs.specsolutions.eu/specsync/jira/features/general-features/specsync-plugins.md>) for details. | no plugins |
| `allowDownloadingThirdPartyPlugins` | If set to true, SpecSync is allowed to download plugin packages created by 3rd parties from nuget.org or the specified package source. | `false` |
| `pluginCacheFolder` | Custom plugin cache folder to be used by SpecSync to download plugin packages. | plugins stored in the SpecSync app data folder |
| `disablePluginCache` | If set to true, SpecSync will always download or extract the plugin package even if the same plugin package version has been used already. This is useful for testing plugins. | `false` |
| `evaluationMode` | If set to true, SpecSync will not fail when the license scenario limit is reached but completes the synchronization up to the limit. | `false` |
| `forceProcessingRemovalsOnFilter` | If set to true, SpecSync will process removed local test cases (ie. add tag and remove from remote scope), even if the synchronization is filtered. See [Remote scope](<https://docs.specsolutions.eu/specsync/jira/features/common-synchronization-features/remote-scope.md#detection-of-removed-test-cases-with-filtered-synchronization>) for details. | `false` |
| `treatWarningsAsErrors` | If set to true, SpecSync will treat warnings as errors. The command fails when warnings occur. This provides greater security and ensures that warnings are addressed. Can be overridden by the `--treatWarningsAsErrors` [command line option](<https://docs.specsolutions.eu/specsync/jira/reference/command-line-reference.md#common-command-line-options>). | `false` |
| `suppressWarnings` | A list of warning codes (e.g. `W5150`) to be suppressed by SpecSync. For example, `"suppressWarnings": ["W5113", "W5126"]`. | none |
| `feedMessages` | Specifies which SpecSync Feed messages are displayed. `warningsOnly` hides the info and hint messages; warnings (e.g. security notices) are always displayed. See [SpecSync Feed](<https://docs.specsolutions.eu/specsync/jira/features/general-features/specsync-feed.md>) for details. Can also be set in the [user-specific configuration file](<https://docs.specsolutions.eu/specsync/jira/features/general-features/hierarchical-configuration-files.md#user-specific-configuration-files>). Possible values: `all`, `warningsOnly`. | `all` |
| `logFile` | Path for the log file to be created. Can be overridden by the `--log` [command line option](<https://docs.specsolutions.eu/specsync/jira/reference/command-line-reference.md#common-command-line-options>). | no log file |

### Plugin configuration

These settings can be used in the `toolSettings/plugins` array. See [SpecSync Plugins](<https://docs.specsolutions.eu/specsync/jira/features/general-features/specsync-plugins.md>) for details.

| Setting | Description | Default |
| --- | --- | --- |
| `packageId` | The ID of the plugin package (NuGet). | either `packageId` or `assemblyPath` is mandatory |
| `packageVersion` | The full version of the plugin package. | mandatory if `packageId` is specified |
| `packageSource` | The package source (NuGet v3 feed or local folder) to be used to download the plugin package. | uses nuget.org feed |
| `assemblyPath` | The path for the SpecSync plugin assembly (dll file). | either `packageId` or `assemblyPath` is mandatory |
| `parameters` | Optional parameters for the plugin. Please contact the maintainer of the plugin for the specific values. |  |

-
- [Hierarchical configuration files](<https://docs.specsolutions.eu/specsync/jira/features/general-features/hierarchical-configuration-files.md>)
