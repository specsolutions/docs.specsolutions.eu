# Configuration reference

SpecSync can be configured using a json configuration file, by default called `specsync.json`. This section contains a detailed reference of the SpecSync configuration options. For a general introduction about how SpecSync configuration works, please check the [Configuration file](<https://docs.specsolutions.eu/specsync/features/general-features/configuration-file.md>) page.

The [Setup and Configure](<https://docs.specsolutions.eu/specsync/installation/setup-and-configure.md>) page contains information about how to initialize the configuration file.

> [!NOTE]
>
> Most IDE editors (e.g. Visual Studio, Atom, Visual Studio Code) provide auto-completion and in-place documentation for SpecSync configuration files. Please make sure you keep the `"$schema"` setting at the top of the file.

## A minimal configuration file

The following example shows a minimal configuration file.

```javascript
{
  "$schema": "https://schemas.specsolutions.eu/specsync4azuredevops-config-v5-latest.json",
  "compatibilityVersion": "5",

  "remote": {
    "projectUrl": "https://specsyncdemo.visualstudio.com/MyCalculator",
  }
}
```

> [!NOTE]
>
> The `compatibilityVersion` setting at the top of the file specifies the SpecSync version that the configuration file was created for. The new SpecSync features can be used even if the compatibility version is older than the current version, but if the default values of some settings change in the future, SpecSync will not apply these default unless the compatibility version is updated.

## Root-level settings

The `$schema` setting specifies the JSON schema URL for the configuration file. This enables auto-completion and validation in most IDE editors.

All other root-level settings and sections are listed [below](<#available-configuration-sections>).

## Configuration sections

The settings in the configuration file are grouped into different configuration sections. Each configuration section is a JSON object following the syntax:

```javascript
{  // start of the file
  ...
  "section1": {
    // settings for section 'section1' 
  },
  ...  
}  // end of the file
```

> [!NOTE]
>
> The leading comma (`,`) after the curly brace close (`}`) of `section1` is not needed if this is the last section in the file.

> [!NOTE]
>
> The SpecSync configuration file supports `//` comments.

## Available configuration sections

The following settings and configuration sections can be used at the root level of the configuration file. Click on the name of the section for detailed documentation.

The [`knownRemotes`](<https://docs.specsolutions.eu/specsync/reference/configuration/configuration-knownremotes.md>) section is not listed here, because it is for the [user-specific configuration file](<https://docs.specsolutions.eu/specsync/features/general-features/hierarchical-configuration-files.md#user-specific-configuration-files>).

| Setting | Description | Default |
| --- | --- | --- |
| `compatibilityVersion` | The SpecSync version that the configuration file was created for. New SpecSync features can be used even if the compatibility version is older than the current version, but if the default values of some settings change in the future, SpecSync will not apply these defaults until the compatibility version is updated. Possible values: `3.0`, `3.1`, `3.2`, `3.3`, `3.4`, `5`. | not specified |
| `configurationKey` | A key that uniquely identifies this configuration within the Azure DevOps project. It is required for some remote scopes and prevents conflicts when multiple configurations are synchronized to the same project. Optional, but recommended. See [Configuration key](<https://docs.specsolutions.eu/specsync/features/common-synchronization-features/configuration-key.md>) for details. | not specified |
| [`toolSettings`](<https://docs.specsolutions.eu/specsync/reference/configuration/configuration-toolsettings.md>) | Settings for the synchronization tool |  |
| [`local`](<https://docs.specsolutions.eu/specsync/reference/configuration/configuration-local.md>) | Settings for the local repository (file system) containing the feature files. |  |
| [`remote`](<https://docs.specsolutions.eu/specsync/reference/configuration/configuration-remote.md>) | Settings for accessing the test cases on the remote Azure DevOps server. |  |
| [`synchronization`](<https://docs.specsolutions.eu/specsync/reference/configuration/configuration-synchronization.md>) | Synchronization settings |  |
| [`hierarchies`](<https://docs.specsolutions.eu/specsync/reference/configuration/configuration-hierarchies.md>) | Specifies Test Case hierarchies to construct from the synchronized Test Cases. See [Synchronizing Test Case hierarchies](<https://docs.specsolutions.eu/specsync/features/common-synchronization-features/synchronizing-test-case-hierarchies.md>) for details. |  |
| [`publishTestResults`](<https://docs.specsolutions.eu/specsync/reference/configuration/configuration-publishtestresults.md>) | Settings related to publishing test results |  |
| [`specFlow`](<https://docs.specsolutions.eu/specsync/reference/configuration/configuration-specflow.md>) | Settings related to synchronizing SpecFlow projects |  |
| [`reqnroll`](<https://docs.specsolutions.eu/specsync/reference/configuration/configuration-reqnroll.md>) | Settings related to synchronizing Reqnroll projects |  |
| [`customizations`](<https://docs.specsolutions.eu/specsync/reference/configuration/configuration-customizations.md>) | Configure customizations |  |
