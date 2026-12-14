---
title: "Exploring the Blockchain on AWS"
description: "Since launching the Sirato (Chainlens) blockchain explorer on the Azure Marketplace earlier this year, many people have asked us if it would be made…"
date: 2019-10-30T00:00:00.000Z
author: conor
cover: ./cover.webp
---

Since launching the Sirato (Chainlens) blockchain explorer on the [Azure Marketplace](https://w3l.cc/azure-offer) earlier this year, many people have asked us if it would be made available on the AWS Marketplace. The wait is finally over! We’re pleased to announce that from today Sirato (Chainlens) is available in the [AWS Marketplace](https://w3l.cc/aws-offer).

![Epirus Available on AWS Marketplace](./exploring-the-blockchain-on-aws-1.webp)

The Sirato (Chainlens) blockchain explorer and smart contract registry is the go-to platform for both business and technical users for working with blockchain networks. It supports Hyperledger Besu, Quorum and other Ethereum based networks.

![Epirus available on AWS marketplace](./exploring-the-blockchain-on-aws-2.webp)

The Sirato (Chainlens) blockchain explorer and smart contract registry is the go-to platform for both business and technical users for working with blockchain networks. It supports Hyperledger Besu, Quorum and other Ethereum based networks.

![Epirus available on AWS marketplace](./exploring-the-blockchain-on-aws-3.webp)

To get started with Sirato on AWS, you can sign up to the offer [here](https://w3l.cc/aws-offer) and launch an Sirato (Chainlens) instance that has been optimised for AWS. You will need to have the details of an RPC connection for your node. For instructions on this, you can head to the Sirato (Chainlens) for AWS [documentation](https://docs.epirus.io/getting_started/#aws).  On AWS, Sirato (Chainlens) provides authenticated access out of the box, when you set it up, your are prompted for a username and password to control access to the instance. This is taken care of via the `epirus setup` command.

```bash
$ sudo epirus setup

Configuring Epirus instance

Please enter a username: <enter username>

New password: <enter password>

Re-type new password: <re-enterpassword>

Adding password for user <username>

Please enter node URL: http://<your-service-url>

Successfully connected to http://<your-service-url>

Configuration written to /usr/local/src/epirus/epirus.conf
```

However, if you wish to add additional credentials after the fact, you can use the new `epirus passwd` command.  

`$ sudo epirus passwd <new or existing username>`

The offer also includes a 7-day free trial, so what are you waiting for?

Head [here](https://w3l.cc/aws-offer) to start working with Sirato (Chainlens) on AWS!
