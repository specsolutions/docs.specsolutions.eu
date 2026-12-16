# re-link

Re-links scenarios (local test cases) to cloned Test Cases in Azure DevOps.

See more details about the command in the [Re-link scenarios to new Test Cases](<https://docs.specsolutions.eu/specsync/features/common-synchronization-features/re-link-scenarios.md>) article.

## Options

In addition the the options listed here, all [common command line options](<https://docs.specsolutions.eu/specsync/reference/command-line-reference.md#common-command-line-options>) can also be used.

| Option | Description | Default |
| :--- | :--- | :--- |
| `--cloneOpId` \<CLONE‑OP‑ID\> | The Id (e.g. `11`) of the Clone Operation the scenarios should be re-linked for. | detect from Test Cases |
| `--workItemClonesFile` \<CSV‑FILE\> | A path of a CSV file that contains additional Work Item clones to be processed in link tags. The file must have a `source` and a `target` column. | no additional Work Item clones provided |

## Examples

Performs the re-link operation where SpecSync will detect the performed Clone Operation automatically from the Test Cases.

```text
dotnet specsync re-link
```

Performs the re-link operation for a specific Code Operation ID `42`.

```text
dotnet specsync re-link --cloneOpId 42
```

Performs the re-link operation in dry-run mode (no actual changes are made)

```text
dotnet specsync re-link --dryRun
```

-
