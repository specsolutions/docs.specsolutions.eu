# Install as native binaries

> [!NOTE]
>
> This install method is available for 64-bit (x64) Windows, Linux and macOS machines. The binaries for Windows are available from v5.8. Other [installation options](<https://docs.specsolutions.eu/specsync/installation.md>) available.

In case installing .NET is not possible, SpecSync can be downloaded as native binaries for Windows, Linux and macOS. The native binaries are precompiled with all dependencies, so no special prerequisite is necessary for the execution. Because of the dependencies, the download package is larger, approximately 35-45 MB (the SpecSync .NET Core Tool package is 5 MB).

The precompiled binaries work with most Linux distributions and macOS versions. If your system is not supported, please [contact support](<https://docs.specsolutions.eu/specsync/contact/specsync-support.md>).

### Step 1: Download and extract files

The SpecSync native binaries can be downloaded directly as a zip file from our website. The download URLs can be found on the [Downloads](<https://docs.specsolutions.eu/specsync/downloads.md>) page. See [Verify the downloaded packages](<https://docs.specsolutions.eu/specsync/installation/verifying-downloads.md>) for how to check the downloaded file with its published checksum.

### Step 2: Check/set executable permissions (Linux, macOS)

After extracting the package, the `SpecSync4AzureDevOps` executable (`SpecSync4AzureDevOps.exe` on Windows) can be found in the root folder of the zip file. Depending on your operating system you might need to set execution permissions to the file with

```bash
chmod +x SpecSync4AzureDevOps
```

### Step 3: Verify installation

You can test the installation by checking the installed SpecSync version. Open a bash shell or a command prompt from your project folder and invoke the following command.

```bash
<EXTRACTED-SPECSYNC-FOLDER>/SpecSync4AzureDevOps version
```

```text
<EXTRACTED-SPECSYNC-FOLDER>\SpecSync4AzureDevOps.exe version
```

If the correct version number is displayed, you are ready to move on to setup and configure SpecSync for the first synchronization. Check the [Setup and Configure](<https://docs.specsolutions.eu/specsync/installation/setup-and-configure.md>) page for the details.
