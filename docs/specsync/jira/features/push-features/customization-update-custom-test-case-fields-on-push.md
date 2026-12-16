# Customization: Update custom Test Case fields on push

The *Custom field updates* customization can be used to update arbitrary Test Case fields that are otherwise would not be changed by SpecSync.

> [!WARNING]
>
> The configuration setting `customizations/customFieldUpdates` has been replaced by `synchronization/fieldUpdates`. See [Update Test Case fields](<https://docs.specsolutions.eu/specsync/jira/features/push-features/update-test-case-fields.md>) feature description for details.
>
> This feature has been deprecated in v5 and will be removed in the next release. Please use the `specsync upgrade` command to upgrade the configuration to the replacement feature.

> [!NOTE]
>
> The *Custom field updates* customization described here is an [Enterprise feature](<https://docs.specsolutions.eu/specsync/jira/licensing.md>).

In order to enable this customization, the `customizations/customFieldUpdates` section of the configuration has to be enabled. The complete reference of the configuration settings can be found in the [customizations configuration reference](<https://docs.specsolutions.eu/specsync/jira/reference/configuration/configuration-customizations.md#customfieldupdates>).

The following example shows a basic configuration that initializes the *Description* field to a message containing the feature name.

```javascript
{
  ...
 "customizations": {
    "customFieldUpdates": {
      "enabled": true,
      "updates": {
        "Description": "Synchronized from feature {feature-name}"
      }
    }
  }
  ...
}
```

> [!WARNING]
>
> Specifying an update for a field that is also updated by SpecSync (e.g. Title) causes unpredictable behavior.

The specified value is a template to be used to update the field. The template can contain placeholders listed in the [reference](<https://docs.specsolutions.eu/specsync/jira/reference/configuration/configuration-synchronization/configuration-synchronization-fieldupdates.md#update-placeholders>).

The specified fields are only updated when the Test Case would otherwise change. If the test case is up-to-date, the custom fields are not going to be updated.

To initialize custom fields with a default value, use the [*Field defaults* customization](<https://docs.specsolutions.eu/specsync/jira/features/push-features/customization-setting-test-case-fields-with-default-values.md>).
