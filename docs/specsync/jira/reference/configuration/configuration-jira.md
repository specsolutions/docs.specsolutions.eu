# jira

This configuration section contains settings to configure the Jira Test Case Management (TCM) solution.

The following example shows the most common options within this section.

```javascript
{
  ...
  "jira": {
    "tcmSolution": "JiraTcmCustomization",
    "customStepsField": {
      "field": {
        "name": "Steps To Complete"
      }
    },
    "testCaseIssueType": {
      "name": "Test Case"
    },
    "testsLinkName": "tests"
  },
  ...
}
```

## Settings

| Setting | Description | Default |
| --- | --- | --- |
| `tcmSolution` | The Test Case Management (TCM) customization solution of the Jira project. Possible values: `JiraTcmCustomization`, `ZephyrScale`. | mandatory |
| `jiraProduct` | Jira Software product you connect to. Possible values: `Cloud`, `DataCenter`. | automatically detected from the server URL |
| `testCaseIssueType` | The Jira Issue Type used for storing Test Cases. Mandatory for `JiraTcmCustomization` TCM. |  |
| `testCaseIssueType/id` | The Jira internal identifier of the Issue Type or Field. Should only be specified when the name would be ambiguous. Cannot be used with `name`. | either `name` or `id` is mandatory |
| `testCaseIssueType/name` | The Jira Issue Type or Field name as it is displayed in the Jira user interface. Cannot be used with `id`. | either `name` or `id` is mandatory |
| `customStepsField` | Specifies details about how Test Case steps are synchronized to a custom multi-line text field. Mandatory for `JiraTcmCustomization` TCM. |  |
| `customStepsField/field` | The reference to the field to store the Test Case steps. If there is no custom field defined for this purpose, the `Description` field can also be used. | mandatory |
| `customStepsField/field/id` | The Jira internal identifier of the Issue Type or Field. Should only be specified when the name would be ambiguous. Cannot be used with `name`. | either `name` or `id` is mandatory |
| `customStepsField/field/name` | The Jira Issue Type or Field name as it is displayed in the Jira user interface. Cannot be used with `id`. | either `name` or `id` is mandatory |
| `testsLinkName` | The name of the link type used for describing that a Test Case tests a particular requirement. Usual values are `tests` or `tested with`. | `tests` |
| `relatedLinkName` | The name of the link type used for describing that a requirement is related to another. | `related` |

## Example: Typical configuration for Jira TCM Customization

```javascript
{
  "remote": {
    "serverUrl": "https://specsyncdemo.atlassian.net/",
    "project": "MyCalculator",
  },
  "jira": {
    "tcmSolution": "JiraTcmCustomization",
    "customStepsField": {
      "field": {
        "name": "Steps To Complete"
      }
    },
    "testCaseIssueType": {
      "name": "Test Case"
    }
  },
  ...
}
```

## Example: Typical configuration for Zephyr Scale

```javascript
{
  "remote": {
    "serverUrl": "https://specsyncdemo.atlassian.net/",
    "project": "MyCalculator",
  },
  "jira": {
    "tcmSolution": "ZephyrScale"
  },
  ...
}
```

-
