# attachments

This configuration section contains settings to allow attaching files to Test Cases during synchronization using tags.

Read more about attaching files to Test Cases in the [Attach files to Test Cases using tags](<https://docs.specsolutions.eu/specsync/jira/features/push-features/attach-files.md>) page.

The following example shows the available options within this sub-section.

```javascript
{
  ...
  "synchronization": {
    ...
    "attachments": {
      "enabled": true,
      "tagPrefixes": [
        "wireframe",
        "specification"
      ],
      "baseFolder": "resources/files"
    },
    ...
  },
  ...
}
```

> [!WARNING]
>
> This feature is planned for a future version of SpecSync for Jira. Please check the [Roadmap](<https://docs.specsolutions.eu/specsync/jira/roadmap.md>) for details.

-
-
