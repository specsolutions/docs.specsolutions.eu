# Synchronization conflict resolution

The *push* and *pull* commands can be used to synchronize the local test cases (e.g. scenarios in a feature file) to Jira or from Jira respectively. For the most of the time this can be done without problems, because either the local test case or the remote Test Case was modified or they have only been changed in a detail that does not effect the synchronization. In some cases though a conflict can occur. This page summarizes the options to handle such conflicts.

> [!NOTE]
>
> It is recommended to agree on a process about changing the tests with the team. Following a clear guideline on when to change the local test case and when the remote Jira Test Case is easier than to resolve change conflicts.

## When does a conflict occur

SpecSync compares the local test case and the remote Test Case with their state at the last synchronization. (See [How SpecSync detects changes](<https://docs.specsolutions.eu/specsync/jira/features/push-features/pushing-scenario-changes-to-test-cases.md#change-detection>) for details.) Whether a change is a conflict depends on the command, because *push* updates the remote Test Case and *pull* changes the local test case. The following table shows the **default behavior**. What happens in case of a conflict can be [configured](<#configuring-the-conflict-resolution-method>).

| Changes since the last synchronization | *push* (default behavior) | *pull* (default behavior) |
| --- | --- | --- |
| Only the local test case was changed | The Test Case is updated | No action is taken, the local change is kept |
| Only the remote Test Case was changed | **Conflict**: the Test Case is updated, the remote change is overwritten | The local test case is changed |
| Both were changed, in a different way | **Conflict**: the Test Case is updated, the remote change is overwritten | **Conflict**: SpecSync asks which version to keep |

Changes of Test Case fields that are not managed by SpecSync do not cause a conflict. There is no conflict either, if both sides were changed in the same way.

## Configuring the conflict resolution method

The conflict resolution method can be selected and configured separately for *push* and *pull* and by default they are set to defaults that are appropriate for the most of the usages (`overwrite` for push and `interactive` for pull).

The chosen conflict resolution method can be configured using the [`/synchronization/push/conflictResolution`](<https://docs.specsolutions.eu/specsync/jira/reference/configuration/configuration-synchronization/configuration-synchronization-push.md>) and [`/synchronization/pull/conflictResolution`](<https://docs.specsolutions.eu/specsync/jira/reference/configuration/configuration-synchronization/configuration-synchronization-pull.md>) settings.

The following table contains the usable conflict resolution methods.

| Method | Description |
| --- | --- |
| `overwrite` | Overrides the target without asking. Useful if the "source-of-truth" is clearly defined. This is the default value for the *push* command. |
| `overwriteWithWarning` | Overrides the target and reports a warning. Use when you want to keep non-interactive overwrite behavior but still get notified. |
| `interactive` | In case of a conflict SpecSync shows the two versions and asks the user interactively to choose. When running on the pipeline or in a non-interactive console, the conflicts will fail the test synchronization, similarly to the `error` option. This is the default value for the *pull* command. |
| `error` | The conflicting tests will be ignored and a test error is registered. The whole synchronization process will fail, but SpecSync will try synchronizing the upcoming scenarios. |
| `skipWithWarning` | Skips the conflicting test and reports a warning (no changes made). |
| `skip` | Skips the conflicting test without a warning (no changes made). |

> [!NOTE]
>
> Choosing for the `error` method can be also used to get notified about conflicting changes on the server.

## Overwriting conflicting changes with `--force`

With the `--force` option of the [push](<https://docs.specsolutions.eu/specsync/jira/reference/command-line-reference/push-command.md>) and [pull](<https://docs.specsolutions.eu/specsync/jira/reference/command-line-reference/pull-command.md>) commands, the conflicting changes are overwritten independently of the configured method:

- For *push* this is the same as the default behavior (`overwrite`), so the `--force` option is needed for this only if you have configured a different method.
- For *pull* the default method is `interactive`, so with the `--force` option SpecSync overwrites the conflicting local changes without asking. If only the local test case was changed, there is no conflict and the local change is kept even with `--force`.

The `--force` option also processes the tests where no change was detected, so it should not be used regularly only for resolving conflicts. To always overwrite the conflicting changes, set the method to `overwrite` instead. To resolve the conflict of a single test, use the `--force` option together with the `--filter` option, e.g. `--force --filter "@tc:P01-T1234"`. For more details about the `--force` option of the push command, see [How SpecSync detects changes](<https://docs.specsolutions.eu/specsync/jira/features/push-features/pushing-scenario-changes-to-test-cases.md#change-detection>).

## Conflicts between SpecSync configurations

If a Test Case was last updated with a different [configuration key](<https://docs.specsolutions.eu/specsync/jira/features/common-synchronization-features/configuration-key.md>), *push* reports a configuration conflict when it would update the Test Case. This is handled by a separate setting, [`/synchronization/push/configurationConflictResolution`](<https://docs.specsolutions.eu/specsync/jira/reference/configuration/configuration-synchronization/configuration-synchronization-push.md>), that supports the methods above except `interactive`. The default is `overwriteWithWarning`. With the `--force` option, the Test Case is updated without a warning.
