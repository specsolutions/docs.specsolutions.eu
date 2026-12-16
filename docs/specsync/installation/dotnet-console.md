# Install as .NET Console App

> [!NOTE]
>
> This install method is available for 64-bit (x64) Windows machines. No installed .NET is needed. Other [installation options](<https://docs.specsolutions.eu/specsync/installation.md>) available.

SpecSync can be used as a Windows Console App (`SpecSync4AzureDevOps.exe`). The tool can be downloaded from NuGet.org (for .NET projects). For other development platforms, use the [native binaries](<https://docs.specsolutions.eu/specsync/installation/native-binaries.md>) for Windows.

> [!NOTE]
>
> From v5.8, the Console App is self-contained: it includes the .NET runtime it needs, so neither .NET Framework nor any other .NET version has to be installed. Earlier versions require .NET Framework v4.6.2 or higher. The NuGet package, the location and the name of the executable have not changed, but the package is larger (approximately 45 MB) and it can be used on 64-bit (x64) Windows only.

## Installing SpecSync .NET Console App from NuGet for .NET projects

The SpecSync .NET Console App is wrapped as a NuGet package, [SpecSync.AzureDevOps.Console](<https://www.nuget.org/packages/SpecSync.AzureDevOps.Console>). The Console App is located in the `tools` folder of the package.

### Step 1: Install package

Installing it to a .NET project is similar to other NuGet packages. You can use the NuGet package manager in Visual Studio or the package management console.

```text
Install-Package SpecSync.AzureDevOps.Console
```

> [!NOTE]
>
> Since the NuGet package does not contain any library that would be referenced from the project, the package does not depend on the .NET version used by the project. It can also be installed to .NET Framework projects.

Depending on your project setup, the package has been downloaded and extracted to

- into the `packages` folder of your solution: \\\\packages\\SpecSync.AzureDevOps.Console.\\
- into the global packages folder: C:\\Users\\\\\\.nuget\\packages\\SpecSync.AzureDevOps.Console\\\\
- into an other folder configured in the `NuGet.config` file

### Step 2: Create/review a CMD file in order to execute the console app easily from the installation folder (optional)

As the package installation folder is pretty complicated to type-in frequently, it is recommended to add a simple command line shell script (`SpecSync4AzureDevOps.cmd`) that executes the tool from the right folder.

A `SpecSync4AzureDevOps.cmd` script that executes the SpecSync .NET Console App from the global packages folder might look similar to this (the version number has to be set according to the SpecSync version you use):

```text
@REM Executing SpecSync .NET Console App by forwarding all command line parameters
@REM Note: the version number has to be updated after a SpecSync version upgrade
SET SPECSYNC_VERSION=3.3.8
%HOMEPATH%\.nuget\packages\SpecSync.AzureDevOps.Console\%SPECSYNC_VERSION%\tools\SpecSync4AzureDevOps.exe %*
```

> [!NOTE]
>
> In case you use NuGet packages from the `packages` folder of your solution the path in the script has to be changed accordingly.

### Step 3: Verify installation

SpecSync is ready to run using the `SpecSync4AzureDevOps.cmd` script. You can test the installation by checking the installed SpecSync version.

```bash
SpecSync4AzureDevOps.cmd version
```

If the correct version number is displayed, you are ready to move on to setup and configure SpecSync for the first synchronization. Check the [Setup and Configure](<https://docs.specsolutions.eu/specsync/installation/setup-and-configure.md>) page for the details.

> [!WARNING]
>
> For a special automated Test Case scenario you might need to install an additional NuGet package to your project. This is usually not necessary even for .NET projects. For details please check the [setup instructions](<https://docs.specsolutions.eu/specsync/installation/setup-and-configure.md#setup-specflow-plugin>).

## Installing SpecSync .NET Console App for other development platforms

From v5.8, the download for Windows is the zip file of the native binaries, which contains the same application. See [Install as native binaries](<https://docs.specsolutions.eu/specsync/installation/native-binaries.md>) for details. Please note that the `SpecSync4AzureDevOps.exe` executable is in the root folder of that zip file, and not in a `tools` folder.

For earlier versions, the zip file for Windows on the [Downloads](<https://docs.specsolutions.eu/specsync/downloads.md>) page is the .NET Console App package. After extracting it, the `SpecSync4AzureDevOps.exe` executable can be found in the `tools` folder.
