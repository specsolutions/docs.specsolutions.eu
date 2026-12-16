# knownRemotes

This configuration section can be used in the [user-specific configuration file](<https://docs.specsolutions.eu/specsync/jira/features/general-features/hierarchical-configuration-files.md#user-specific-configuration-files>) to specify the connection and authentication details of Jira projects that are used by multiple synchronization projects. This way you can avoid repeating the same settings or including credentials in the project repository.

The following example shows a usage of this section.

```javascript
{
  ...
  "knownRemotes": [
    {
      "projectUrl": "https://somecompany.atlassian.net/*",
      "user": "g2x.....................ac2vx57i4a"
    },
    {
      "projectUrl": "https://specsyncdemo.atlassian.net/MyCalculator",
      "user": "y6s.....................ksuc7tsts"
    }
  ],
  ...
}
```

## Settings

The `knownRemotes` section specifies an array of remote configurations. The connection settings of the [remote section](<https://docs.specsolutions.eu/specsync/jira/reference/configuration/configuration-remote.md>) can be used, with the exception that for `knownRemotes` the `projectUrl` can contain a leading asterisk (`*`) to be able to match the settings to all projects with the same URL prefix.

| Setting | Description | Default |
| --- | --- | --- |
| `projectUrl` | The full URL of the Jira project. Can be used instead of `serverUrl` and `project`. See [What is my Jira project URL](<https://docs.specsolutions.eu/specsync/jira/important-concepts/what-is-my-server-url.md>) for details. | either `projectUrl` or `serverUrl` is mandatory |
| `serverUrl` | The base URL of the Jira server. E.g. `https://yourcompany.atlassian.net/`, `http://myjiraserver:9090/` | either `projectUrl` or `serverUrl` is mandatory |
| `project` | The Jira project key that you can see in the URL when you access the project, e.g. `PRJ01` | mandatory if `serverUrl` is specified |
| `authenticationMethod` | The authentication method to be used for connecting to the remote server. Possible values: `UserNamePassword`, `PAT`, `Default`. | choose between `UserNamePassword` and `PAT` automatically |
| `user` | The Jira user name or personal access token (PAT) to be used for authentication. Environment variables can be used in `{env:MYVAR}` form. See [Jira authentication options](<https://docs.specsolutions.eu/specsync/jira/features/general-features/server-authentication-options.md>) for details. | interactive prompt |
| `password` | The password to be used for authentication. Environment variables can be used in `{env:MYVAR}` form. See [Jira authentication options](<https://docs.specsolutions.eu/specsync/jira/features/general-features/server-authentication-options.md>) for details. | interactive prompt |
| `securityProtocol` | The security protocol to be used for the remote connection. Possible values: `Tls`, `Tls11`, `Tls12`, `Tls13`. | system default |
| `ignoreCertificateErrorsForThumbprint` | The thumbprint of the server certificate that should be treated as trusted. It is recommended to install trusted certificates on the operating system instead of using this setting. | SSL is verified by the OS |

-
- [remote](<https://docs.specsolutions.eu/specsync/jira/reference/configuration/configuration-remote.md>)
