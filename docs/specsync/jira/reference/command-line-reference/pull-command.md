# pull

Pulls changes from Jira server to the local repository. This by default includes creation of new scenarios from unlinked test cases (create) and changing scenarios of linked test cases (change).

See more details about the command in the [Pulling Test Case changes to local scenarios](<https://docs.specsolutions.eu/specsync/jira/features/pull-features/two-way-synchronization.md>) article.

## Options

In addition the the options listed here, all [common command line options](<https://docs.specsolutions.eu/specsync/jira/reference/command-line-reference.md#common-command-line-options>) can also be used.

| Option | Description | Default |
| :--- | :--- | :--- |
| `--createOnly` | If specified, the command will create new scenarios for the unlinked Test Cases only and the existing scenarios will not be modified. This setting automatically enables the `enableCreatingNewLocalTestCases` pull setting. | not specified |
| `--force` | If specified, SpecSync changes the scenarios even if no change was detected. It also overrides the `synchronization/pull/conflictResolution` setting: conflicting local changes are always overwritten. See [Synchronization conflict resolution](<https://docs.specsolutions.eu/specsync/jira/features/common-synchronization-features/synchronization-conflict-resolution.md>) for details. | not specified |
| `--filter` \<CONDITION\> | A local test case condition of local test cases that should be included in the current operation (e.g. `@current_sprint and @done` or `$name = "My scenario"`). See [Local test case conditions](<https://docs.specsolutions.eu/specsync/jira/features/general-features/local-test-case-conditions.md>) and [Filters and scopes](<https://docs.specsolutions.eu/specsync/jira/important-concepts/filters-and-scopes.md>) for details. | not filtered |
| `--sourceFileFilter` \<CONDITION\> | An expression of source file patterns that should be included in the current operation (e.g. `Folder1/**/*.feature`). The source file patterns are [glob patterns](<https://speclink.me/specsync-glob>). See [Filters and scopes](<https://docs.specsolutions.eu/specsync/jira/important-concepts/filters-and-scopes.md>) for details. | not filtered by source file |

> [!WARNING]
>
> The *Creating new scenarios from Test Cases* feature and the related `--createOnly` option is planned for a future version of SpecSync for Jira. Please check the [Roadmap](<https://docs.specsolutions.eu/specsync/jira/roadmap.md>) for details.

## Examples

Pulls remote changes from Jira using the configured settings in the `specsync.json` configuration file:

```text
dotnet specsync pull
```

Pulls remote changes using the specified [Personal Access Token (PAT)](<https://docs.specsolutions.eu/specsync/jira/features/general-features/server-authentication-options.md#jira-personal-access-tokens>) for authentication:

```text
dotnet specsync pull --user 52yny...........................nycsetda
```

Pulls remote changes related to the scenarios tagged with @ordering and @backend:

```text
dotnet specsync pull --filter "@ordering and @backend"
```

Pulls unlinked Test Cases to new scenarios but ignores changed Test Cases:

```text
dotnet specsync pull --createOnly
```

-
