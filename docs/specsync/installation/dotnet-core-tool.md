# Install as .NET tool

> [!NOTE]
>
> This install method is available for machines with .NET SDK 8 or higher (including .NET 9, .NET 10, .NET 11) installed regardless of whether the BDD project uses .NET or whether it uses .NET Core. Other [installation options](<https://docs.specsolutions.eu/specsync/installation.md>) available.

The most convenient way to use SpecSync is to install it as a .NET tool. While the SpecSync .NET tool requires .NET 8, 9, 10 SDK or .NET 11 SDK to be installed, that can be installed to any platforms, including Linux and macOS. It also supports execution in Docker containers. .NET 10 SDK can be installed from the [.NET Download](<https://dotnet.microsoft.com/download>) page. We recommend installing the latest .NET SDK with long-term support (LTS).

> [!WARNING]
>
> Microsoft ended the support of .NET 8 and .NET 9 on 10 November 2026. SpecSync still runs with them, but it displays a warning, and the SpecSync versions released after 10 May 2027 and SpecSync v6 will not run with them. SpecSync v5.8 and later versions do not run with .NET 6 and .NET 7. Please use SpecSync with .NET 10 or any of the other supported platforms. See the [support policy for .NET versions](<https://docs.specsolutions.eu/specsync/reference/compatibility.md#support-policy-for-.net-versions>) for details. If you cannot install a supported .NET version, you can use the [native binaries](<https://docs.specsolutions.eu/specsync/installation/native-binaries.md>) or the [Docker image](<https://docs.specsolutions.eu/specsync/installation/docker-image.md>), which do not need an installed .NET.

SpecSync can be installed as .NET tool, even if the project does not use .NET (e.g. uses Cucumber Java) or if it uses a different version of .NET (e.g. .NET Framework v4.7).

SpecSync should be installed as a *local* .NET tool (.NET tools can also be installed globally for the machine, but that is more suitable for general, non project specific tools). By installing as local tool, you can use different SpecSync versions for different projects and the required SpecSync version is registered in the project repository. You can read more about .NET local tools on [Microsoft Docs](<https://docs.microsoft.com/en-us/dotnet/core/tools/global-tools#install-a-local-tool>).

[▶ Video tutorial about installing SpecSync as a .NET tool](<https://youtu.be/czUI-geOYmY>)

### Step 1: Initialize .NET local tool configuration (if needed)

If you haven't used any .NET local tool in your project, you need to create the necessary configuration file. Otherwise this step can be skipped.

For initializing the configuration files, you need to run the `dotnet new tool-manifest` command from the solution or repository root directory.

```bash
dotnet new tool-manifest
```

This command creates a manifest file named `dotnet-tools.json` under the `.config` directory. This file should be added to source control so that all other members of the team can use the same tools.

### Step 2: Install SpecSync as a .NET local tool

Once the .NET local tool configuration is initialized SpecSync can be easily installed using the `dotnet tool install` command. This will download and install the latest version of SpecSync from NuGet.org.

```bash
dotnet tool install SpecSync.AzureDevOps
```

> [!WARNING]
>
> In case there is a custom NuGet source configured in your organization that does not mirror SpecSync packages, you might receive an error. In that case specifying the NuGet package source might help.
>
> You can specify the package source by adding the `--add-source  https://api.nuget.org/v3/index.json --ignore-failed-sources` command line options to the command. For further solutions for this problem, please check the [Troubleshooting guide](<https://docs.specsolutions.eu/specsync/contact/troubleshooting.md#nuget-package-not-found>)

The SpecSync packages on NuGet.org are signed. See [Verify the downloaded packages](<https://docs.specsolutions.eu/specsync/installation/verifying-downloads.md#nuget-packages>) for how to check the signature.

### Step 3: Verify installation

SpecSync is ready to run using the `dotnet specsync` command. You can test the installation by checking the installed SpecSync version.

```bash
dotnet specsync version
```

If the correct version number is displayed, you are ready to move on to setup and configure SpecSync for the first synchronization. Check the [Setup and Configure](<https://docs.specsolutions.eu/specsync/installation/setup-and-configure.md>) page for the details.

### Step 4: Restore SpecSync for other people working with your project

To be able to use the .NET local tools you have installed by other members of the same project, they need to "restore" the installed tools. This can be performed using the `dotnet tool restore` command, that restores all .NET local tools of the project. See more information about this command on [Microsoft Docs](<https://docs.microsoft.com/en-us/dotnet/core/tools/global-tools#install-a-local-tool>).

The same command should be performed in build servers when [SpecSync is integrated to the CI pipeline](<https://docs.specsolutions.eu/specsync/important-concepts/synchronizing-test-cases-from-build.md>).

```bash
dotnet tool restore
```

> [!WARNING]
>
> For a special automated Test Case scenario you might need to install an additional NuGet package to your project. This is usually not necessary even for .NET projects. For details please check the [setup instructions](<https://docs.specsolutions.eu/specsync/installation/setup-and-configure.md#setup-specflow-plugin>).

## Upgrading SpecSync .NET tool

There are several ways to upgrade SpecSync if it was installed as a .NET tool. The most simple way is to use the `dotnet tool update` command. See more information about this command on [Microsoft Docs](<https://docs.microsoft.com/en-us/dotnet/core/tools/dotnet-tool-update>).

The following command upgrades SpecSync to the latest release version.

```bash
dotnet tool update SpecSync.AzureDevOps
```

You can also upgrade SpecSync to a specific version using the --version option.

```bash
dotnet tool update SpecSync.AzureDevOps --version 3.3.8
```

> [!NOTE]
>
> To be able to upgrade to a preliminary version, you always need to specify the exact version number explicitly using the --version option.
