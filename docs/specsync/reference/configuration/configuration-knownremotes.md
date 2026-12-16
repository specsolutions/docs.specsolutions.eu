# knownRemotes

This configuration section can be used in the [user-specific configuration file](<https://docs.specsolutions.eu/specsync/features/general-features/hierarchical-configuration-files.md#user-specific-configuration-files>) to specify the connection and authentication details of Azure DevOps projects that are used by multiple synchronization projects. This way you can avoid repeating the same settings or including credentials in the project repository.

The following example shows a usage of this section.

```javascript
{
  ...
  "knownRemotes": [
    {
      "projectUrl": "https://dev.azure.com/myorg/*",
      "user": "g2x.....................ac2vx57i4a"
    },
    {
      "projectUrl": "https://dev.azure.com/otherorg/OtherProject",
      "user": "y6s.....................ksuc7tsts"
    }
  ],
  ...
}
```

## Settings

The `knownRemotes` section specifies an array of remote configurations. The connection settings of the [remote section](<https://docs.specsolutions.eu/specsync/reference/configuration/configuration-remote.md>) can be used, with the exception that for `knownRemotes` the `projectUrl` can contain a leading asterisk (`*`) to be able to match the settings to all projects with the same URL prefix.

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

-
- [remote](<https://docs.specsolutions.eu/specsync/reference/configuration/configuration-remote.md>)
