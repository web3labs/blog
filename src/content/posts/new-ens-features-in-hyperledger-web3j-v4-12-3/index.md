---
title: "New ENS Features in Hyperledger Web3j v4.12.3"
description: "The Ethereum Name Service (ENS) is a cornerstone of the decentralized web, simplifying blockchain interactions by replacing complex Ethereum addresses with…"
date: 2025-02-04T13:57:55.000Z
author: nischal
guid: "67a21b63de27970001bc5840"
cover: ./cover.webp
---

The Ethereum Name Service (ENS) is a cornerstone of the decentralized web, simplifying blockchain interactions by replacing complex Ethereum addresses with human-readable names. With the release of v4.12.3 of Hyperledger Web3j, an LF Decentralized Trust project, developers gain powerful new features to manage and interact with ENS, bringing significant improvements to identity management and metadata handling in decentralized applications.

## What is ENS?

The Ethereum Name Service (ENS) is a decentralized naming system built on the Ethereum blockchain. It translates machine-readable identifiers like Ethereum addresses into human-readable names such as alice.eth. This simplifies interactions with the blockchain by allowing users to:

- Send and receive assets using readable names instead of long hexadecimal addresses.
- Interact with decentralized applications (dApps) more intuitively.
- Access decentralized websites hosted via ENS.

ENS operates similarly to the traditional Domain Name System (DNS) but is designed for Web3. It maps ENS names to Ethereum addresses, smart contracts, IPFS content, and other types of data, making blockchain interactions more user-friendly.

## Overview of Existing ENS Features in Hyperledger Web3j

Hyperledger Web3j has long supported core ENS functionality, including:

1. **Forward Resolution**: Resolve an ENS name (e.g., alice.eth) to its corresponding Ethereum address.
2. **Reverse Resolution**: Retrieve the primary ENS name associated with a given Ethereum address.

You can use ENS names anywhere you wish to transact in Web3j. In practice this means, in smart contract wrappers, when you load them, such as:

![](./image-png-jan-23-2025-06-34-14-0576-pm.png)

Also, when performing Ether transfers, such as using the command line tools:

![](./image-png-jan-23-2025-06-35-37-8668-pm.png)

## What’s New in Hyperledger Web3j v4.12.3?

The latest release introduces a host of new ENS-related features that expand its capabilities:

### 1\. *Set Primary ENS Name for Any Address*

Web3j now allows developers to set the primary ENS name for any Ethereum address. This feature is vital for establishing human-readable identities within decentralized applications, enhancing user experience.

### 2\. *Manage ENS Records*

ENS names can store additional metadata in the form of ENS records. Web3j v4.12.3 enables developers to:

- Retrieve records such as avatar, email, url, description, location, and more.
- Dynamically update these records to personalize or enhance ENS metadata.

### 3\. *ENS Metadata Service Integration*

With integration into the ENS Metadata Service, Web3j now allows fetching detailed ENS information, including:

- Registration and expiration dates
- Associated metadata and records
- Ownership and resolver details.

This feature simplifies access to ENS-related data and supports rich metadata handling for dApps.

### 4\. *Extended Chain Support*

Web3j has expanded ENS support to additional Ethereum networks:

- Holesky (Ethereum testnet)
- Linea Mainnet
- Linea Testnet

This multi-chain support ensures greater flexibility for developers working in diverse blockchain environments.

## Code Examples

Below are some practical examples to illustrate these new features:

1\. *Forward Resolution: ENS Name to Address*

![](./image-png-jan-23-2025-06-39-17-8862-pm.png)

2\. *Reverse Resolution: Address to Primary ENS Name*

![](./image-png-jan-23-2025-06-40-40-4303-pm.png)

3\. *Setting Primary ENS Name*

![](./image-png-jan-23-2025-06-41-27-5149-pm.png)

4\. *Manage ENS Records*

![](./image-png-jan-23-2025-06-42-28-3444-pm.png)

5\. *Get Namehash and Labelhash*

![](./image-png-jan-23-2025-06-43-56-7156-pm.png)

6\. *Retrieve Owner and Resolver Details*

![](./image-png-jan-23-2025-06-44-19-6815-pm.png)

7\. *Fetch ENS Metadata*

![](./image-png-jan-23-2025-06-44-48-5932-pm.png)

## Why These Updates Matter

***For Developers***

- Simplifies interaction with ENS, enabling advanced use cases like decentralized identity, metadata management, and personalized dApps.
- Enhances multi-chain flexibility, allowing developers to build on both testnets and mainnets.

***For the ENS Ecosystem***

- Promotes greater adoption of ENS through improved tooling and user experience.
- Encourages dApp developers to leverage ENS for decentralized identity solutions.

If you’re interested in reviewing the implementation, you can check out the pull request on GitHub: [Web3j ENS Features PR #2116](https://github.com/hyperledger-web3j/web3j/pull/2116)

## Conclusion

Hyperledger Web3j remains dedicated to supporting and advancing the Ethereum Name Service ecosystem. This release is a testament to the team’s commitment to enhancing ENS functionality.

Try out Web3j v4.12.3 today and start leveraging these powerful new ENS features. Share your feedback, suggest improvements, and help shape the future of ENS support in Web3j. You can find us [here](https://discord.com/channels/905194001349627914/1195062053682032700) on the [LF Decentralized Trust Discord](https://discord.gg/BCSKp4MKJm) or register for our community calls [here](https://zoom-lfx.platform.linuxfoundation.org/meeting/91039311441?password=484884e5-07e3-4d4e-a371-6c3c7c235e69&invite=true).

Let’s build a more decentralized and user-friendly Web3 ecosystem together!
