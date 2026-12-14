---
title: "Web3j Six Month Project Update"
description: "November 2024 - April 2025 This report summarizes the activities and accomplishments of Web3j, an LF Decentralized Trust project, from November 2024 to…"
date: 2025-04-29T09:10:37.000Z
author: george
guid: "68109495670a1300013504c2"
cover: ./cover.png
---

**November 2024 - April 2025**

This report summarizes the activities and accomplishments of Web3j, an LF Decentralized Trust project, from November 2024 to April 2025. During this period, the project made significant strides in improving the framework’s functionality, enhancing user engagement, and bolstering overall community interaction.

Key highlights include successful library upgrades, a noteworthy LF Decentralized Trust mentorship initiative, and critical integrations that elevate Web3j's capabilities and compatibility. This document outlines the achievements against previously set goals and provides an overview of additional developments that enrich the Web3j ecosystem.

## Performance Against Prior Goals

The current project roadmap is public and can be found [here](https://lf-hyperledger.atlassian.net/wiki/spaces/WEB3J/pages/23101932/Roadmap+2024+-+2025).

## Goals Achieved

During the last six months, the project has achieved the following goals:

- Upgrade web3j-android branch to the latest version and release libraries as Android artifacts - this was done during the 2024 mentorship under Hyperledger Foundation:
  - [Mentorship details](https://lf-hyperledger.atlassian.net/wiki/spaces/INTERN/pages/21960780/Hyperledger+Web3j+Enhancing+Android+Support+with+Updated+web3j-android+Integration);
  - Code changes:
    - [https://github.com/LFDT-web3j/web3j/pull/2110](https://github.com/LFDT-web3j/web3j/pull/2110);
    - [https://github.com/LFDT-web3j/web3j/pull/2122](https://github.com/LFDT-web3j/web3j/pull/2122);
  - Results:
    - [https://github.com/LFDT-web3j/web3j/tree/web3j-android](https://github.com/LFDT-web3j/web3j/tree/web3j-android);
    - Release [v4.12.3-android](https://github.com/LFDT-web3j/web3j/releases/tag/v4.12.3-android);
- Organized the First Web3J Hyperledger Ecosystem Summit - an event at which we connected with the enterprise users of Web3j and collected feedback:
  - [Details link](https://lf-hyperledger.atlassian.net/wiki/spaces/WEB3J/pages/48070770/1st+Hyperledger+Web3j+Summit+Community)
  - [Blog post](/first-hyperledger-web3j-summit/)
  - [Summit record](https://www.youtube.com/watch?v=1BxsRL65jY0)
- Connect with the community through various events:
  - Event: [What’s New With The Smart Contract & Ethereum Network Library](https://www.meetup.com/lfdt-london/events/304029316/)
  - Public contributors call every 2 weeks.
- Solved bugs and closed part of the open issues:
  - Closed 15 open issues across all Web3j repositories;
  - Implemented, reviewed, and merged over 20 Pull requests in the Web3j repositories that fixed different bugs or improved the functionalities, such as:
    - Fix ENS CCIP, ERC-3668
    - Fix build scripts on web3j-android
    - Fix Web3j Transaction logic to return the expected chainId when interacting with Solidity 0.8.26 or 0.8.27
    - Clean subscription after EVM websocket disconnects
    - Catch all the exception during EVM response parsing
    - Improve codebase by fixing Sonar reported issues
- Extended ENS integration support ([details in this blog post](/new-ens-features-in-hyperledger-web3j-v4-12-3/)):
  - Added support for Holesky
  - Set Primary Name functionality
  - Manage ENS record metadata
  - Manage ENS Service metadata
- Refactor the off-chain gas provider inside the library to work dynamically: https://github.com/LFDT-web3j/web3j/pull/2142
- Enhanced Web3j libraries by migration to Java 21, Kotlin 2.1.0 and integration with a more recent version of the EVM client, Besu:
  - web3j-evm : [https://github.com/LFDT-web3j/web3j-evm/pull/122](https://github.com/LFDT-web3j/web3j-evm/pull/122)
  - web3j-unit: [https://github.com/LFDT-web3j/web3j-unit/pull/92](https://github.com/LFDT-web3j/web3j-unit/pull/92)
  - web3j: [https://github.com/LFDT-web3j/web3j/pull/2166](https://github.com/LFDT-web3j/web3j/pull/2166)
  - web3j-cli: [https://github.com/LFDT-web3j/web3j-cli/pull/121](https://github.com/LFDT-web3j/web3j-cli/pull/121)
  - web3j-gradle-plugin: [https://github.com/LFDT-web3j/web3j-gradle-plugin/pull/98](https://github.com/LFDT-web3j/web3j-gradle-plugin/pull/98)
  - web3j-maven-plugin: [https://github.com/LFDT-web3j/web3j-maven-plugin/pull/137](https://github.com/LFDT-web3j/web3j-maven-plugin/pull/137)
- Prague/Electra Upgrade:
  - EIP-7702 support: https://github.com/LFDT-web3j/web3j/pull/2178

## Other Accomplishments

Except the goals mentioned above we managed to achieve other accomplishments also for Web3j project:

- Removed "Hyperledger" from the project name to streamline the Web3j brand under LF Decentralized Trust
- Submitted and got approval for two Web3j mentorship programs, which will take place in 2025, under Linux Foundation Decentralized Trust Membership Program:
  - [LFDT - Web3j Libraries Full Development Lifecycle](https://mentorship.lfx.linuxfoundation.org/project/aaa11b52-96b5-46d9-86dc-f5cd099377a1) - This project aims to enhance the core Web3j by improving and bringing up to date its component libraries as web3j-unit, web3j-evm, web3j-openapi, focusing on reducing existing issues and integrating the missing EIPs. By improving the additional Web3j libraries, we aim to streamline development workflows, enhance testability, and create a more robust framework that simplifies Ethereum development for Java and JVM-based projects.
  - [LFDT - Web3j: Enhancing JVM Android Support with Kotlin Wrappers for Solidity Smart Contracts](https://mentorship.lfx.linuxfoundation.org/project/203b283e-8d7c-46d5-bd92-b0c98e00b9ec) - This project proposes to build upon the accomplishments of the prior mentorship by further enhancing and expanding the functionalities of the Web3j-Android library. Given Kotlin's prominence as the preferred programming language for Android development, this initiative aims specifically to facilitate the generation of Kotlin-based smart contract wrappers.
- Added support for Solidity versions 0.8.27, 0.8.28, 0.8.29 in web3j compiler ([web3j-sokt](https://github.com/LFDT-web3j/web3j-sokt/pull/34)) for processing new Solidity Smart Contracts
- Fixed external imports of the Solidity Smart Contracts  for the resulting Java Wrappers in order to manage complex smart contracts which are using different libraries within the web3j: [https://github.com/LFDT-web3j/web3j-solidity-gradle-plugin/pull/78](https://github.com/LFDT-web3j/web3j-solidity-gradle-plugin/pull/78)
- Improved the Java Wrapper smart contract generation for files that have duplicate event names: [https://github.com/LFDT-web3j/web3j/pull/2124](https://github.com/LFDT-web3j/web3j/pull/2124)
- Added RPC support for Linea networks: [https://github.com/LFDT-web3j/web3j/pull/2150](https://github.com/LFDT-web3j/web3j/pull/2150)
- Added support for Solidity Custom Error Type: [https://github.com/LFDT-web3j/web3j/pull/2173](https://github.com/LFDT-web3j/web3j/pull/2173)
- Released three versions for the library during this period:
  - [4.14.0](https://github.com/LFDT-web3j/web3j/releases/tag/v4.14.0)
  - [4.13.0](https://github.com/LFDT-web3j/web3j/releases/tag/v4.13.0)
  - [4.12.3-android](https://github.com/LFDT-web3j/web3j/releases/tag/v4.12.3-android)
  - [4.12.3](https://github.com/LFDT-web3j/web3j/releases/tag/v4.12.3)

## Conclusion

The past six months have marked considerable progress for the Web3j project. The successful completion of major updates, including the significant upgrade to web3j-android and improved ENS integration, exemplifies the team's commitment to continuous improvement and innovation.

Additionally, proactive community engagement, highlighted by the first Web3j Hyperledger Ecosystem Summit and frequent contributor interactions, has fostered a more vibrant and collaborative environment. Looking forward, approved mentorship programs and ongoing enhancements underscore a promising trajectory for Web3j, ensuring it remains a robust, versatile tool for Ethereum and smart contract developers.
