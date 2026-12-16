# remote

This configuration section contains settings for accessing the test cases on the remote Azure DevOps server.

The following example shows the most common options within this section.

```javascript
{
  ...
  "remote": {
    "projectUrl": "https://specsyncdemo.visualstudio.com/MyCalculator",
    "user": "myuser",
    "password": "{env:MYPWD}",
    "scope": {
      "type": "testSuite",
      "testSuite": {
        "path": "BDD Scenarios",
        "testPlan": "My Plan"
      }
    }
  },
  ...
}
```

## Settings

> [!NOTE]
>
> The connection and authentication settings of the Azure DevOps project can also be specified in the [`knownRemotes`](<https://docs.specsolutions.eu/specsync/reference/configuration/configuration-knownremotes.md>) section of the user-specific configuration file. Check [Hierarchical configuration files](<https://docs.specsolutions.eu/specsync/features/general-features/hierarchical-configuration-files.md#user-specific-configuration-files>) for details.

| Setting | Description | Default |
| --- | --- | --- |
| `projectUrl` | The full URL of the Azure DevOps project (including project collection name if necessary). Must not include project team name: for multi-team projects the root project URL has to be specified. See [What is my Azure DevOps project URL](<https://docs.specsolutions.eu/specsync/important-concepts/what-is-my-server-url.md>) for details. | mandatory |
| `authenticationMethod` | The authentication method to be used for connecting to the remote server. Possible values: `Interactive`, `ServicePrincipal`, `UserNamePassword`, `PAT`, `Default`. | choose between `UserNamePassword` and `PAT` automatically |
| `user` | The Azure DevOps user name or personal access token (PAT) to be used for authentication. For `ServicePrincipal` authentication method the application ID is specified here. Environment variables can be used in `{env:MYVAR}` form. See [Azure DevOps authentication options](<https://docs.specsolutions.eu/specsync/features/general-features/server-authentication-options.md>) for details. | interactive prompt |
| `password` | The password to be used for authentication. For `ServicePrincipal` authentication method the client secret is specified here. Environment variables can be used in `{env:MYVAR}` form. See [Azure DevOps authentication options](<https://docs.specsolutions.eu/specsync/features/general-features/server-authentication-options.md>) for details. | interactive prompt |
| `tenantId` | Only for `ServicePrincipal` authentication method: specify the Microsoft Entra Tenant ID. Mandatory for this authentication method. | not specified |
| `authenticationCertificateThumbprint` | Only for `ServicePrincipal` authentication method: specify the thumbprint of the client certificate to be used for authentication. The certificate has to be saved to the Personal certificate store. | client secret (`password`) is used |
| `securityProtocol` | The security protocol to be used for the remote connection. Possible values: `Tls`, `Tls11`, `Tls12`, `Tls13`. | system default |
| `ignoreCertificateErrorsForThumbprint` | The thumbprint of the server certificate that should be treated as trusted. It is recommended to install trusted certificates on the operating system instead of using this setting. See the [troubleshooting guide](<https://docs.specsolutions.eu/specsync/contact/troubleshooting.md#authentication-ssl-error-the-remote-certificate-is-invalid-according-to-the-validation-procedure.-wh>) for details. | SSL is verified by the OS |
| `azureDevOps` | Azure DevOps server configuration settings |  |
| `azureDevOps/testCaseWorkItemName` | The name of the Test Case work item in a localized Azure DevOps process. | `Test Case` |
| `azureDevOps/testSuiteWorkItemName` | The name of the Test Suite work item in a localized Azure DevOps process. | `Test Suite` |
| `azureDevOps/testsRelationName` | The name of the `Tests` relation in a localized Azure DevOps process. | `Tests` |
| `azureDevOps/relatedRelationName` | The name of the `Related` relation in a localized Azure DevOps process. | `Related` |
| `azureDevOps/testPlanWorkItemName` | The name of the Test Plan work item in a localized Azure DevOps process. | `Test Plan` |
| `scope` | Specifies the set of remote Test Cases that are considered to be synchronized from this configuration. This is required for detecting local test case deletions and also used for pull operation to create new local test cases. See [Remote scope](<https://docs.specsolutions.eu/specsync/features/common-synchronization-features/remote-scope.md>) for details. |  |
| `scope/type` | The remote scope type or `none` if remote scope is disabled. Possible values: `none`, `tag`, `testSuite`, `managedQuery`. | mandatory |
| `scope/testSuite` | Specifies a Test Suite within the Azure DevOps project as remote scope. The `type` setting must be set to `testSuite` to use it. If the Test Suite specified by `titleSearch` or `path` does not exist, SpecSync creates it (in the Test Plan specified by `testPlan`, if set). | mandatory if `type` is `testSuite` |
| `scope/testSuite/titleSearch` | The title of the Test Suite to search for. Cannot be used with `path` or `id`. For suites with non-unique names, please use the `id` or `path` setting. | either `path`, `titleSearch` or `id` is mandatory |
| `scope/testSuite/id` | The ID of the Test Suite. Cannot be used with `path` or `titleSearch`. | either `path`, `titleSearch` or `id` is mandatory |
| `scope/testSuite/path` | The path of the Test Suite within the Test Plan, separated by `/`, e.g. `Suite 1/Suite 2`. The value `/` refers to the root Test Suite of the Test Plan. Cannot be used with `titleSearch` or `id`. | either `path`, `titleSearch` or `id` is mandatory |
| `scope/testSuite/testPlan` | The name or ID of the Test Plan to search the Test Suite in, e.g. `My Plan` or `#1234`. (Recommended) | not specified |

-
