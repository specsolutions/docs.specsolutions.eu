# local

This configuration section contains settings for the local repository (file system) containing the feature files.

The following example shows the available options within this section.

```javascript
{
  ...
  "local": {
    "projectType": "projectFile",
    "projectFilePath": "MyProject.Specs\\MyProject.Specs.csproj",

    "condition": "@done and not (@ignored or @planned)",

    "sourceFiles": [
      "Folder1/",
      "Folder3/**/alpha*.feature"
    ],

    "defaultDocumentLanguage": "en-US"
  },
  ...
}
```

## Settings

| Setting | Description | Default |
| --- | --- | --- |
| `projectType` | The type of the local test case project configuration. `projectFile`: loads the source file list from a .NET C\# project file (`.csproj`). SpecSync detects the project file by extension in the folder of the configuration file by default, but the project file path can also be specified in the `local/projectFilePath` setting. `folder`: loads the source files from a particular folder and its sub-folders. The folder can be specified in the `local/folder` setting. Further project types can be provided by [plugins](<https://docs.specsolutions.eu/specsync/jira/features/general-features/specsync-plugins.md>). Possible values: `projectFile`, `folder`. | detect .NET project file or feature files in the folder of the configuration file |
| `projectFilePath` | The path of the project file, if applicable. Can contain an absolute or a relative path to the config file folder. It may contain environment variables in `...%MYENV%...` form. | detect .NET project file or empty in case of folder project types |
| `folder` | The folder to search the source or project files. Can contain an absolute or a relative path to the config file folder. It may contain environment variables in `...%MYENV%...` form. | the folder of the configuration file |
| `condition` | A [local test case condition](<https://docs.specsolutions.eu/specsync/jira/features/general-features/local-test-case-conditions.md>) of scenarios that should be included in synchronization (e.g. `not @ignore` or `@done and not (@ignored or @planned)`). See [Excluding scenarios from synchronization](<https://docs.specsolutions.eu/specsync/jira/features/common-synchronization-features/excluding-scenarios-from-synchronization.md>) for details. | all scenarios included |
| `sourceFiles` | A list of source file pattern expressions that should be included in synchronization (e.g. `Folder1/**/*.feature` or `A.feature and not B.feature`). Multiple items are combined with `or`. The items are [local test case conditions](<https://docs.specsolutions.eu/specsync/jira/features/general-features/local-test-case-conditions.md>) with source file predicates (glob patterns). See [Excluding scenarios from synchronization](<https://docs.specsolutions.eu/specsync/jira/features/common-synchronization-features/excluding-scenarios-from-synchronization.md>) for details. | all source files included |
| `defaultDocumentLanguage` | The default document (feature file) language, e.g. `de-AT`. | get from SpecFlow/Reqnroll configuration or use `en-US` |

## Example: Synchronize feature files of a SpecFlow project

The SpecFlow project can be detected in the folder of the configuration file usually, in this case **no additional configuration is required**. (SpecSync tries to find a `.csproj` file in the folder.) In case there are multiple .NET project in the folder or the configuration file is not stored in the project root, you should configure SpecSync as below:

```javascript
{
  ...
  "local": {
    "projectType": "projectFile",
    "projectFilePath": "MyProject\\MyProjectFile.csproj"
  },
  ...
}
```

## Example: Synchronize feature files from the `features` folder

For Cucumber-based projects, it is common to store the feature files in a folder called `features`. In order to synchronize the feature files with this setup, the project type has to be configured to `folder` and the required folder path has to be specified in the `folder` setting:

```javascript
{
  ...
  "local": {
    "projectType": "folder",
    "folder": "features"
  },
  ...
}
```

You can invoke the synchronization as usual:

```text
path-to-specsync-package/tools/SpecSync4AzureDevOps.exe push
```

## Example: Synchronize specific feature files

The following example synchronizes a specific set of feature files.

Let's imagine a folder structure as the following:

```text
features/
features/feature_a.feature
features/group_a/feature_b.feature
features/group_a/feature_c.feature
features/group_a/area_1/feature_d.feature
features/group_b/feature_e.feature
```

In this example SpecSync is configured to synchronize all feature files that are:

- within `features/group_b` (so currently `feature_e.feature`)
- have a name that starts with `feature_d` (so currently `features/group_a/area_1/feature_d.feature`)

```javascript
{
  ...
  "local": {
    "projectType": "folder",
    "sourceFiles": [
      "features/group_b/",
      "features/**/feature_d*.feature"
    ]
  },
  ...
}
```

You can invoke the synchronization as usual:

```text
path-to-specsync-package/tools/SpecSync4AzureDevOps.exe push
```

-
