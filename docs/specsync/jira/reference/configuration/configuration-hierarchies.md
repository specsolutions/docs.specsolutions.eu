# hierarchies

Specifies Test Case hierarchies to construct from the synchronized Test Cases.

> [!WARNING]
>
> The Test Case hierarchy synchronization is only available to *SpecSync for Azure DevOps* currently. The feature will be available for *SpecSync for Jira* soon.

To read more about synchronizing Test Case hierarchies and further examples see the [Synchronizing Test Case hierarchies](<https://docs.specsolutions.eu/specsync/jira/features/common-synchronization-features/synchronizing-test-case-hierarchies.md>) page.

> [!NOTE]
>
> Synchronizing to multiple hierarchies or hierarchies with more than 20 nodes requires an [Enterprise license](<https://docs.specsolutions.eu/specsync/jira/licensing.md>).

The following example shows the most common options within this section.

specsync.json

```json
{
  ...
  "hierarchies": [
    {
      "name": "folder-hierarchy",
      "type": "folders"
    }
  ],
  ...
}
```

-
