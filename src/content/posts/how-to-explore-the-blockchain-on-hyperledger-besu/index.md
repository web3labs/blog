---
title: "How to explore the blockchain on Hyperledger Besu"
description: "Ever since we created the Sirato (Chainlens) blockchain explorer, we wanted to ensure it works seamlessly with several different Enterprise Ethereum (and of…"
date: 2019-09-25T00:00:00.000Z
author: conor
cover: ./cover.webp
---

Ever since we created the Sirato (Chainlens) blockchain explorer, we wanted to ensure it works seamlessly with several different Enterprise Ethereum (and of course regular Ethereum) blockchain clients.

Until recently, Quorum was the only enterprise client that we fully supported along with its privacy features. We’re pleased to say that from September 2019, Sirato (Chainlens) supports the [Hyperledger Besu](https://www.hyperledger.org/projects/besu) (formerly Pantheon) project too.

![Epirus Supports Hyperledger Besu](./2-oct-21-2022-04-31-43-97-pm.webp)

We’re pleased to see Besu in Hyperledger. The team at Web3 Labs have been contributing to Besu for some time, working on their privacy features and also ensuring first-class support in [Web3j](http://web3j.io/).  We’ve tried to keep things as simple as possible for our users — Sirato (Chainlens) works out of the box with either Besu or Quorum — you don’t need to tell it which you’re using when you start it. If you want to check it out, simply run:

```bash
git clone https://github.com/blk-io/epirus-free.git

cd epirus-free

NODE_ENDPOINT=http://<node_endpoint> docker-compose up
```

Or, if you’d like to run up the full version in Azure, you can head [here](https://w3l.cc/medium-azure) to get started.  If you want to check out the transaction privacy support, find a contract or transaction that your blockchain node is privy to.

![Epirus Enterprise Blockchain Explorer](./3-3.webp)

Then when you open the specific transaction in Sirato (Chainlens), you’ll be able to view the input bytecode for the transaction.

![Epirus Enterprise Blockchain Explorer](./4-1.webp)

Of course if the Besu node is not privy to the private transaction this information will not be available.

That’s all for now, stay tuned for some more big updates on both Sirato (Chainlens) and Web3j.
