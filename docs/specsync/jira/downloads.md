# Downloads

SpecSync is available as a portable .NET tool, so we recommend using that on all platforms, including macOS/Linux. See [Install as .NET tool](<https://docs.specsolutions.eu/specsync/jira/installation/dotnet-core-tool.md>) for details.

The following links contain direct download options as an alternative to that.

> [!NOTE]
>
> From v5.7, the SHA-256 checksums of the download packages and the digest of the Docker image are listed with each release below. The checksums are in `SHA256SUMS` format, so you can save them to a file and verify the downloaded packages with `sha256sum -c SHA256SUMS` (Linux, macOS) or compare them with the result of `Get-FileHash <file>` (PowerShell). The "any platform" packages (and the Windows packages before v5.8) are signed NuGet packages with signed binaries. From v5.8, the Windows packages contain the [native binaries](<https://docs.specsolutions.eu/specsync/jira/installation/native-binaries.md>), which are also signed. See [Verify the downloaded packages](<https://docs.specsolutions.eu/specsync/jira/installation/verifying-downloads.md>) for details.

## v5

- Windows: [SpecSync.Jira.Console.5.7.0.zip](<https://content.specsolutions.eu/specsync/release/SpecSync.Jira.Console.5.7.0.zip>)
- Linux: [SpecSync.Jira.5.7.0-linux-x64.zip](<https://content.specsolutions.eu/specsync/release/SpecSync.Jira.5.7.0-linux-x64.zip>)
- OSX: [SpecSync.Jira.5.7.0-osx-x64.zip](<https://content.specsolutions.eu/specsync/release/SpecSync.Jira.5.7.0-osx-x64.zip>)
- Any platform (.NET 8, 9, 10 or .NET 11 SDK required): [SpecSync.Jira.5.7.0.zip](<https://content.specsolutions.eu/specsync/release/SpecSync.Jira.5.7.0.zip>)

SHA-256 checksums of v5.7.0 (`SHA256SUMS` format):

```text
7b6a7f687a789a99d48f1a6302460cdf475bb25896d23b8e907e75a852a647c1  SpecSync.Jira.5.7.0-linux-x64.zip
42195bb6bf5b18687744ec9708ab3e41456248dd63f598d89d1ca3d3dac7f08a  SpecSync.Jira.5.7.0-osx-x64.zip
78fcf2df1a7ad53751652d9a178352c3d26cf5b4d6850b3bbbc9d71312c13bc4  SpecSync.Jira.5.7.0.zip
4aca9ecb0beca1a43f1fba33681611f1d29aab791ef45a3527ad2e66bd6f19c8  SpecSync.Jira.Console.5.7.0.zip
```

Docker image `specsolutions/specsync4jira:5.7.0`, digest `sha256:cee244368916095134e406f151675349887ae1967acf6d81d2a9015d6eb071a8`. Pull it by digest: `docker pull specsolutions/specsync4jira@sha256:cee244368916095134e406f151675349887ae1967acf6d81d2a9015d6eb071a8`

## v1.3

- Windows: [SpecSync.Jira.Console.1.3.5.zip](<https://content.specsolutions.eu/specsync/release/SpecSync.Jira.Console.1.3.5.zip>)
- Linux: [SpecSync.Jira.1.3.5-linux-x64.zip](<https://content.specsolutions.eu/specsync/release/SpecSync.Jira.1.3.5-linux-x64.zip>)
- OSX: [SpecSync.Jira.1.3.5-osx-x64.zip](<https://content.specsolutions.eu/specsync/release/SpecSync.Jira.1.3.5-osx-x64.zip>)
- Any platform (.NET Core 3.1, .NET 5 or .NET 6 SDK required): [SpecSync.Jira.1.3.5.zip](<https://content.specsolutions.eu/specsync/release/SpecSync.Jira.1.3.5.zip>)

SHA-256 checksums of v1.3.5 (`SHA256SUMS` format):

```text
de2f84329b83cf1dbb4351cc1945d1b669c8d87e4d230793f448137a2befe754  SpecSync.Jira.1.3.5-linux-x64.zip
b0a74c9efc17b42b9f51fe4c877050fc6a1d510fb8008659213ae89728cf5ca9  SpecSync.Jira.1.3.5-osx-x64.zip
0907afe800a90608d57ac03e56e315b21f753d1067b9d9e16a6d271519507f85  SpecSync.Jira.1.3.5.zip
be695cfd85d00184c64a65d4a1770da92b464c358e8f964741d2ab75e6cc9532  SpecSync.Jira.Console.1.3.5.zip
```

Docker image `specsolutions/specsync4jira:1.3.5`, digest `sha256:d62477559d78dfb9aeee6ed0a6bb4fff4dafdb2b3921d053ecf16c6d5bc7864b`. Pull it by digest: `docker pull specsolutions/specsync4jira@sha256:d62477559d78dfb9aeee6ed0a6bb4fff4dafdb2b3921d053ecf16c6d5bc7864b`

## v1.2

- Windows: [SpecSync.Jira.Console.1.2.0.zip](<https://content.specsolutions.eu/specsync/release/SpecSync.Jira.Console.1.2.0.zip>)
- Linux: [SpecSync.Jira.1.2.0-linux-x64.zip](<https://content.specsolutions.eu/specsync/release/SpecSync.Jira.1.2.0-linux-x64.zip>)
- OSX: [SpecSync.Jira.1.2.0-osx-x64.zip](<https://content.specsolutions.eu/specsync/release/SpecSync.Jira.1.2.0-osx-x64.zip>)
- Any platform (.NET Core 3.1, .NET 5 or .NET 6 SDK required): [SpecSync.Jira.1.2.0.zip](<https://content.specsolutions.eu/specsync/release/SpecSync.Jira.1.2.0.zip>)

## v1.1

- Windows: [SpecSync.Jira.Console.1.1.1.zip](<https://content.specsolutions.eu/specsync/release/SpecSync.Jira.Console.1.1.1.zip>)
- Linux: [SpecSync.Jira.1.1.1-linux-x64.zip](<https://content.specsolutions.eu/specsync/release/SpecSync.Jira.1.1.1-linux-x64.zip>)
- OSX: [SpecSync.Jira.1.1.1-osx-x64.zip](<https://content.specsolutions.eu/specsync/release/SpecSync.Jira.1.1.1-osx-x64.zip>)
- Any platform (.NET Core 3.1, .NET 5 or .NET 6 SDK required): [SpecSync.Jira.1.1.1.zip](<https://content.specsolutions.eu/specsync/release/SpecSync.Jira.1.1.1.zip>)

## v1.0

- Windows: [SpecSync.Jira.Console.1.0.1.zip](<https://content.specsolutions.eu/specsync/release/SpecSync.Jira.Console.1.0.1.zip>)
- Linux: [SpecSync.Jira.1.0.1-linux-x64.zip](<https://content.specsolutions.eu/specsync/release/SpecSync.Jira.1.0.1-linux-x64.zip>)
- OSX: [SpecSync.Jira.1.0.1-osx-x64.zip](<https://content.specsolutions.eu/specsync/release/SpecSync.Jira.1.0.1-osx-x64.zip>)
- Any platform (.NET Core 3.1, .NET 5 or .NET 6 SDK required): [SpecSync.Jira.1.0.1.zip](<https://content.specsolutions.eu/specsync/release/SpecSync.Jira.1.0.1.zip>)
