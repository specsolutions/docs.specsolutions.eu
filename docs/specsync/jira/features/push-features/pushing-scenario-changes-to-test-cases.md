# Pushing scenario changes to Test Cases

SpecSync can synchronize scenarios and scenario execution results with Jira Test Cases. The most commonly used command to achieve this is to upload (push) the scenario changes to Test Cases that is provided using the SpecSync [`push` command](<https://docs.specsolutions.eu/specsync/jira/reference/command-line-reference/push-command.md>).

The SpecSync push command processed all scenarios in the [local feature set](<https://docs.specsolutions.eu/specsync/jira/important-concepts/how-to-define-the-local-feature-set-to-be-synchronized.md>) (e.g. the `features` folder of your project), detects if there were any change since the last synchronization and updates the Test Case if necessary.

You can find all available command line options for the push command in the [push command line reference](<https://docs.specsolutions.eu/specsync/jira/reference/command-line-reference/push-command.md>). The configuration options related to push are in the [synchronization](<https://docs.specsolutions.eu/specsync/jira/reference/configuration/configuration-synchronization.md>) section of the configuration file.

The connection between the scenario and the Test Case in Jira is established with a *test case link tag*. By default the link tag uses the format `@tc:P01-T1234`, but both the `tc` prefix and the separator `:` can be configured (with `synchronization/tagPrefixSeparators` and `synchronization/linkLabelSeparator`), so you can also have test case links that use different format, e.g. `@TestCase=P01-T1234`. In the documentation we use the default test case link tag format.

Depending on the changes of the scenario, the push command performs different actions in Jira as the following table shows.

| Changes | Actions |
| --- | --- |
| The scenario is new (not yet linked to a Test Case) | A new Test Case work item is created and the scenario is tagged with a link tag (e.g. `@tc:P01-T1234`) to document the ID of the created Test Case. |
| The scenario is linked and up-to-date with the Test Case | No action is taken |
| The scenario has been changed since the last synchronization | The Test Case is updated with the changes. (No change in the feature file.) |
| The scenario has been synchronized, but since the last synchronization the Test Case has been updated. | The push command by default overwrites the changes of the Test Case fields that are maintained by SpecSync (e.g. title, steps, tags). The changes in other fields (e.g. description) are not changed.<br><br>A different conflict handling method can also be configured. See [Synchronization conflict resolution](<https://docs.specsolutions.eu/specsync/jira/features/common-synchronization-features/synchronization-conflict-resolution.md>) for details.<br><br>In case you would like to preserve the changes of the fields maintained by SpecSync, you have to use the [pull command](<https://docs.specsolutions.eu/specsync/jira/features/pull-features/two-way-synchronization.md>) first. |
| The scenario has been removed | SpecSync does not delete the related Test Case. If SpecSync is configured with a *remote scope* (recommended), the Test Case will be tagged with `specsync:removed`. You can review the Test Cases of this tag and delete them manually. (The tag is removed from the Test Case if the scenario is restored.) For details on how to specify the remote scope and how does SpecSync detects hand processes removed local test cases, please check the [Remote scope](<https://docs.specsolutions.eu/specsync/jira/features/common-synchronization-features/remote-scope.md>) documentation. |

> [!NOTE]
>
> The SpecSync push command needs to modify the feature file when a new scenario is synchronized. The feature file change has to be preserved in the source control (commit & push), otherwise when other users perform a push, Test Case duplicates will be created.
>
> When performing the push on a build pipeline, or in any other cases where local changes cannot be preserved, the push command has to be invoked with the `--disableLocalChanges` switch. More information about using SpecSync in build pipelines can be found in the [Use SpecSync from build or release pipeline](<https://docs.specsolutions.eu/specsync/jira/important-concepts/synchronizing-test-cases-from-build.md>) guide.

> [!NOTE]
>
> You can perform the push operation with the `--linkOnly` flag so that it only links new scenarios and does not update existing Test Cases.

> [!NOTE]
>
> SpecSync operations, including the push command supports "dry-run" mode using the `--dryRun` command line option. In dry-run mode, no change is made neither to Jira nor to the feature files, so you can test the impact of an operation without making an actual change.

## How SpecSync detects changes

To decide whether a linked Test Case has to be updated, SpecSync uses a hash-based change detection. Whenever SpecSync saves a Test Case, it calculates a hash value of the local test case (e.g. the scenario) and stores it with the Test Case in Jira. On the next push, SpecSync calculates the hash of the local test case again and compares it with the stored hash. The main flow of the decision is the following:

- If the hash values match and the last change of the Test Case was made by SpecSync, the Test Case is considered to be **up-to-date** and no further checks are needed.
- If the hash values differ (the local test case has changed), but the Test Case has not been modified in Jira since the last synchronization, SpecSync continues with the **update**.
- If the Test Case has been modified in Jira since the last synchronization, updating it would overwrite the remote change. This is a **conflict**, even if the local test case has not changed. SpecSync handles it with the configured conflict resolution method. By default (`overwrite`), it continues with the update. See [Synchronization conflict resolution](<https://docs.specsolutions.eu/specsync/jira/features/common-synchronization-features/synchronization-conflict-resolution.md>) for details.

During the update SpecSync compares the individual Test Case fields with the values calculated from the local test case and only modifies the fields that are different. If none of the fields are different, the Test Case remains up-to-date.

The actual up-to-date check is a bit more complex than this, because SpecSync also performs additional checks to handle special situations (e.g. when the local test case has been reverted to an earlier version), but the main principle is the same.

### What changes are considered

Only the local test cases that are within the [local feature set](<https://docs.specsolutions.eu/specsync/jira/important-concepts/how-to-define-the-local-feature-set-to-be-synchronized.md>) (configured with the `condition`, `folder` and `sourceFiles` settings of the `local` configuration section) and that are not excluded with the `--filter` or `--sourceFileFilter` [command line options](<https://docs.specsolutions.eu/specsync/jira/reference/command-line-reference/push-command.md>) are processed. See [Filters and scopes](<https://docs.specsolutions.eu/specsync/jira/important-concepts/filters-and-scopes.md>) for details.

For a single Test Case, SpecSync only considers the fields that are managed by SpecSync, i.e. the fields listed in the [Test Case fields updated by the push command](<#test-case-fields-updated-by-the-push-command>) section, the fields configured with the [Update Test Case fields](<https://docs.specsolutions.eu/specsync/jira/features/push-features/update-test-case-fields.md>) feature (`synchronization/fieldUpdates`) and the fields controlled by other synchronization settings. If a Test Case field that is not managed by SpecSync is changed (e.g. the description, when it is not configured with `fieldUpdates`), the Test Case is still considered to be up-to-date, and the change does not cause a conflict.

### Forcing the update with `--force`

The `--force` option of the [push command](<https://docs.specsolutions.eu/specsync/jira/reference/command-line-reference/push-command.md>) overrides the hash-based decision and makes SpecSync perform the field-level comparison for all Test Cases in scope, even if no change was detected. Since the field-level comparison is still in place, the Test Cases that have no field-level differences remain up-to-date even with `--force`.

In case of a [conflict](<https://docs.specsolutions.eu/specsync/jira/features/common-synchronization-features/synchronization-conflict-resolution.md>), `--force` overrides the configured conflict resolution method and overwrites the remote changes. This only makes a difference if you have configured a method other than the default `overwrite`.

The `--force` option is not needed for the regular usage of SpecSync. There are a few configuration changes that SpecSync cannot detect automatically. In these cases, the documentation of the setting indicates that the push command has to be invoked **once** with the `--force` option to apply the change to the existing Test Cases.

> [!WARNING]
>
> Using the `--force` option by default (e.g. in a pipeline) is not recommended. Jira might transform the values of some fields when they are saved. SpecSync can compensate for most of these transformations, but in rare cases the field-level comparison may detect a difference that is not a real change. Without `--force`, the hash-based change detection prevents unnecessary updates, but with `--force` such Test Cases might be updated in every synchronization.
>
> If you experience that some changes are not synchronized without using `--force`, please [contact support](<https://docs.specsolutions.eu/specsync/jira/contact/specsync-support.md>) instead.

### Checking the change detection result

When the push command is invoked with the `--verbose` (`-v`) [command line option](<https://docs.specsolutions.eu/specsync/jira/reference/command-line-reference.md#common-command-line-options>), SpecSync displays the reason of the change detection decision for each local test case. For example, when running with `--force` the output might look like this:

```text
Add two simple numbers; Features\Addition.feature => #748322
# Force update: The remote Test Case was not changed, and the local test case was not changed
  Test Case #748322 up-to-date.
```

This means that based on the hash no change was detected on either side, but the update was forced. As the Test Case finally remained up-to-date, all the fields managed by SpecSync were equal to the values calculated from the scenario.

If you suspect an issue with the change detection, please [contact support](<https://docs.specsolutions.eu/specsync/jira/contact/specsync-support.md>). The support team can help you to diagnose the problem with additional diagnostic tools.

## Test Case fields updated by the push command

> [!NOTE]
>
> This documentation page is in progress. Please check back later.

## Include synchronized Test Cases to Test Case hierarchies

SpecSync can also help you to organize the remote Test Cases into hierarchical structures.

For details on how to include Test Cases to hierarchies, please check the [Synchronizing Test Case hierarchies](<https://docs.specsolutions.eu/specsync/jira/features/common-synchronization-features/synchronizing-test-case-hierarchies.md>) feature documentation.
