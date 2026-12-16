# push

Pushes changes of the scenarios on the local repository to the Jira server. This includes linking of new scenarios to new test cases (link) and updating test cases of linked scenarios (update).

See more details about the command in the [Pushing scenario changes to Test Cases](<https://docs.specsolutions.eu/specsync/jira/features/push-features/pushing-scenario-changes-to-test-cases.md>) article.

## Options

In addition the the options listed here, all [common command line options](<https://docs.specsolutions.eu/specsync/jira/reference/command-line-reference.md#common-command-line-options>) can also be used.

| Option | Description | Default |
| :--- | :--- | :--- |
| `--linkOnly` | If specified, the command will link new scenarios to new Test Cases only and the existing Test Cases will not be updated. | not specified |
| `--disableLocalChanges` | If specified, only those changes will be performed that do not need any change in the local feature file. Linking new scenarios is skipped. Overrides `synchronization/disableLocalChanges` setting of the configuration file. See [Synchronizing test cases from build](<https://docs.specsolutions.eu/specsync/jira/important-concepts/synchronizing-test-cases-from-build.md>) for details. | not specified |
| `--force` | If specified, SpecSync checks and updates the Test Cases even if no change was detected. It also overrides the `synchronization/push/conflictResolution` setting: conflicting remote changes are always overwritten. The check is done field by field: Test Cases that have no field-level differences remain up-to-date. Only needed in the special cases that are indicated in the documentation (e.g. after changing the automation `condition` setting); not intended for regular usage. See [How SpecSync detects changes](<https://docs.specsolutions.eu/specsync/jira/features/push-features/pushing-scenario-changes-to-test-cases.md#change-detection>) and [Synchronization conflict resolution](<https://docs.specsolutions.eu/specsync/jira/features/common-synchronization-features/synchronization-conflict-resolution.md>) for details. | not specified |
| `--filter` \<CONDITION\> | A local test case condition of local test cases that should be included in the current operation (e.g. `@current_sprint and @done` or `$name = "My scenario"`). See [Local test case conditions](<https://docs.specsolutions.eu/specsync/jira/features/general-features/local-test-case-conditions.md>) and [Filters and scopes](<https://docs.specsolutions.eu/specsync/jira/important-concepts/filters-and-scopes.md>) for details. | not filtered |
| `--sourceFileFilter` \<CONDITION\> | An expression of source file patterns that should be included in the current operation (e.g. `Folder1/**/*.feature`). The source file patterns are [glob patterns](<https://speclink.me/specsync-glob>). See [Filters and scopes](<https://docs.specsolutions.eu/specsync/jira/important-concepts/filters-and-scopes.md>) for details. | not filtered by source file |

## Examples

Pushes local changes to Jira using the configured settings in the `specsync.json` configuration file:

```text
dotnet specsync push
```

Pushes local changes using the specified [Personal Access Token (PAT)](<https://docs.specsolutions.eu/specsync/jira/features/general-features/server-authentication-options.md#jira-personal-access-tokens>) for authentication:

```text
dotnet specsync push --user 52yny...........................nycsetda
```

Pushes local changes of the scenarios tagged with @ordering and @backend:

```text
dotnet specsync push --filter "@ordering and @backend"
```

Pushes local changes of the scenarios in `order.feature`):

```text
dotnet specsync push --sourceFileFilter "order.feature"
```

-
