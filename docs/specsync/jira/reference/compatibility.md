# Compatibility

## Supported Jira systems

SpecSync for Jira might work with other Jira installations as well, but it has been tested with the following configurations:

- Jira Cloud
- Jira Server / Data Center v9
- Jira Server / Data Center v8
- Zephyr Scale Server / Data Center v9

> [!NOTE]
>
> For the different supported Test Case Management (TCM) solution, please check the [Jira Test Case Management (TCM) solution](<https://docs.specsolutions.eu/specsync/jira/important-concepts/jira-test-case-management-solutions.md>) guide.

## Supported operating systems and platforms

SpecSync is supported on Windows, Linux and MacOS operating systems. It can be installed as a standalone tool or as a .NET tool. Please check [Installation & Setup](<https://docs.specsolutions.eu/specsync/jira/installation.md>) for details on which installation option is available on the different target systems.

> [!NOTE]
>
> SpecSync does not use Log4J and therefore it is not affected by the vulnerability [CVE-2021-44228](<https://github.com/advisories/GHSA-jfh8-c2jp-5v3q>).

## Supported systems for running SpecSync without an installed .NET

The [.NET Console App](<https://docs.specsolutions.eu/specsync/jira/installation/dotnet-console.md>) (from v5.8) and the [native binaries](<https://docs.specsolutions.eu/specsync/jira/installation/native-binaries.md>) include the .NET 10 runtime, so they run on every 64-bit (x64) operating system version that is [supported by .NET 10](<https://github.com/dotnet/core/blob/main/release-notes/10.0/supported-os.md>). The .NET Console App up to v5.7 requires .NET Framework 4.6.2 or later.

## Supported .NET frameworks for running SpecSync as .NET tool

SpecSync can be run using the following .NET versions as a [.NET tool](<https://docs.specsolutions.eu/specsync/jira/installation/dotnet-core-tool.md>):

- .NET 11 (latest)
- .NET 10 (recommended)
- .NET 9 — *out of support, up to the SpecSync v5 versions released until 10 May 2027*
- .NET 8 — *out of support, up to the SpecSync v5 versions released until 10 May 2027*
- .NET 7 — *up to SpecSync v5.7*
- .NET 6 — *up to SpecSync v5.7*
- .NET Framework 4.7.2 — *up to SpecSync v3.4*
- .NET Framework 4.6.2 — *up to SpecSync v3.4*
- .NET 5 — *up to SpecSync v3.4*
- .NET 3.1 — *up to SpecSync v3.4*

> [!WARNING]
>
> Microsoft ended the support of .NET 8 and .NET 9 on 10 November 2026, so these frameworks will [not receive security updates in the future](<https://aka.ms/dotnet-core-support>). SpecSync displays the warning W5162 when it runs with them (from v5.8). Please use SpecSync with .NET 10 or any of the other supported platforms.
>
> SpecSync v5.8 and later versions do not run with .NET 6 and .NET 7.

### Support policy for .NET versions

SpecSync supports a .NET version for 6 months after [Microsoft ended the support](<https://aka.ms/dotnet-core-support>) of it:

- **In the 6 months after the end of the Microsoft support,** the new releases of the main SpecSync versions that already supported the .NET version still run with it, but they display a warning. A new main version (e.g. v6) might not support it anymore.
- **After the 6 months,** the new SpecSync releases do not run with the .NET version anymore. This also applies to the update releases (e.g. v5.9) of the existing main versions.
- The SpecSync versions that have been released earlier are not affected, they can still be used with the .NET version.

The policy applies from SpecSync v5.8. The following table contains the dates for the currently supported .NET versions.

| .NET version | End of Microsoft support | End of SpecSync support | Notes |
| --- | --- | --- | --- |
| .NET 8 | 10 November 2026 | 10 May 2027 | not supported by SpecSync v6 |
| .NET 9 | 10 November 2026 | 10 May 2027 | not supported by SpecSync v6 |
| .NET 10 | 14 November 2028 | 14 May 2029 |  |
| .NET 11 | 14 November 2028 | 14 May 2029 |  |

The policy concerns only the .NET tool. The other [installation options](<https://docs.specsolutions.eu/specsync/jira/installation.md>) include the .NET runtime that they need.

> [!NOTE]
>
> **Important:** The .NET framework used for running SpecSync does not have to be the same as the .NET framework of the synchronized project. For example, you can use SpecSync with .NET 10 to synchronize scenarios from a .NET Framework 4.7.2 project. This applies to any BDD project regardless of its framework (.NET, Java, Python, JavaScript, etc.).

## Supported BDD tools

SpecSync can synchronize any scenarios that are written in Gherkin format. Gherkin format is used by many tools in many platforms, like Cucumber, Cucumber JVM, Cucumber.js, Behat, Behave, SpecFlow and also Reqnroll. Please refer to the [Getting started](<https://docs.specsolutions.eu/specsync/jira/getting-started.md>) for detailed instructions how to setup SpecSync with the different BDD tools.

## Supported test result formats

| BDD Tool | Runner | Extension | Format specifier |
| --- | --- | --- | --- |
| Reqnroll | MsTest/NUnit/xUnit | TRX | `trx` |
| Reqnroll | NUnit | XML | `reqnrollNUnitXml` |
| Reqnroll | Cucumber Messages output | NDJSON | `cucumberMessagesNdjson` |
| SpecFlow | MsTest/NUnit/xUnit | TRX | `trx` |
| SpecFlow | SpecFlow+ Runner | TRX | `trx` |
| SpecFlow | NUnit | XML | `specFlowNUnitXml` |
| SpecFlow | NUnit v2 | XML | `specFlowNUnit2Xml` |
| Cucumber (Java, JavaScript, Ruby) | `json` formatter | JSON | `cucumberJson` |
| Cucumber (Java, JavaScript, Ruby) | `message` formatter | NDJSON | `cucumberMessagesNdjson` |
| Cucumber Java | JUnit | XML | `cucumberJavaJUnitXml` |
| Cucumber Java | Surefire | XML | `cucumberJavaSurefireXml` |
| Cucumber.js | cucumber-junit-formatter | XML | `cucumberJsJUnitXml` |
| [Cypress](<https://docs.specsolutions.eu/specsync/jira/important-concepts/using-specsync-with-cypress.md>) |  | JSON | `cypressCucumberJson` |
| Jest | jest-cucumber | XML | `jestCucumberXml` |
| Python Behave | `--junit` | XML | `pythonBehaveXml` |
| Python Behave | `-f json` or `-f json.pretty` | JSON | `pythonBehaveJson` |
| PyTest.BDD |  | XML | `pyTestBddXml` |
| Cucumber Studio (Hiptest) |  | JSON | `hiptestJson` |

Other test result formats are added on request. Please [contact support](<https://docs.specsolutions.eu/specsync/jira/contact/specsync-support.md>).

## Supported SpecFlow versions

Synchronizing scenarios from SpecFlow projects and publishing test results is supported for **any SpecFlow versions**.

## Supported Reqnroll versions

Synchronizing scenarios from [Reqnroll](<https://reqnroll.net>) projects and publishing test results is supported for **any Reqnroll versions**.
