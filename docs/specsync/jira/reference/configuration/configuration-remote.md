# remote

This configuration section contains settings for accessing the test cases on the remote Jira server.

The following example shows the most common options within this section.

```javascript
{
  ...
  "remote": {
    "serverUrl": "https://specsyncdemo.atlassian.net/",
    "project": "MyCalculator",
    "user": "myuser",
    "password": "{env:MYPWD}",
  },
  ...
}
```

## Settings

> [!NOTE]
>
> The connection and authentication settings of the Jira project can also be specified in the [`knownRemotes`](<https://docs.specsolutions.eu/specsync/jira/reference/configuration/configuration-knownremotes.md>) section of the user-specific configuration file. Check [Hierarchical configuration files](<https://docs.specsolutions.eu/specsync/jira/features/general-features/hierarchical-configuration-files.md#user-specific-configuration-files>) for details.

| Setting | Description | Default |
| --- | --- | --- |
| `serverUrl` | The base URL of the Jira server. E.g. `https://yourcompany.atlassian.net/`, `http://myjiraserver:9090/` | mandatory |
| `project` | The Jira project key that you can see in the URL when you access the project, e.g. `PRJ01` | mandatory |
| `authenticationMethod` | The authentication method to be used for connecting to the remote server. Possible values: `UserNamePassword`, `PAT`, `Default`. | choose between `UserNamePassword` and `PAT` automatically |
| `user` | The Jira user name or personal access token (PAT) to be used for authentication. Environment variables can be used in `{env:MYVAR}` form. See [Jira authentication options](<https://docs.specsolutions.eu/specsync/jira/features/general-features/server-authentication-options.md>) for details. | interactive prompt |
| `password` | The password to be used for authentication. Environment variables can be used in `{env:MYVAR}` form. See [Jira authentication options](<https://docs.specsolutions.eu/specsync/jira/features/general-features/server-authentication-options.md>) for details. | interactive prompt |
| `securityProtocol` | The security protocol to be used for the remote connection. Possible values: `Tls`, `Tls11`, `Tls12`, `Tls13`. | system default |
| `ignoreCertificateErrorsForThumbprint` | The thumbprint of the server certificate that should be treated as trusted. It is recommended to install trusted certificates on the operating system instead of using this setting. | SSL is verified by the OS |
| `scope` | Specifies the set of remote Test Cases that are considered to be synchronized from this configuration. This is required for detecting local test case deletions and also used for pull operation to create new local test cases. See [Remote scope](<https://docs.specsolutions.eu/specsync/jira/features/common-synchronization-features/remote-scope.md>) for details. |  |
| `scope/type` | The remote scope type or `none` if remote scope is disabled. Possible values: `none`, `tag`. | mandatory |

> [!WARNING]
>
> The `ignoreCertificateErrorsForThumbprint` setting is planned for a future version of SpecSync for Jira. Please check the [Roadmap](<https://docs.specsolutions.eu/specsync/jira/roadmap.md>) for details.

-
