---
title: "Chainlens Blockchain Explorer - free version now available"
description: "Hot off the heels of our Chainlens blockchain explorer release on Azure, we refreshed our free blockchain explorer offering. Now you can use our flagship…"
date: 2019-06-04T00:00:00.000Z
author: conor
cover: ./cover.webp
---

Hot off the heels of our Chainlens blockchain explorer release on [Azure](https://medium.com/web3labs/azure-blockchain-service-explorer-495e6702d762), we refreshed our free blockchain explorer offering.

![Epirus Enterprise Blockchain Explorer](./3-4.webp)
*Chainlens supports private transactions in Quorum*

Now you can use our flagship Chainlens explorer on Quorum, Ethereum and Azure Blockchain Service. Pantheon support will also be available very soon!  To get started, head over to the project   [GitHub repo](https://github.com/blk-io/epirus-free), or simply run the following commands:

```bash
git clone https://github.com/blk-io/blk-explorer-free.git

NODE_ENDPOINT=http://<node_endpoint> docker-compose up
```

Then open   [http://localhost/](http://localhost/)  on your browser. You’ll see our new initialisation page while it’s booting up.

![Epirus Enterprise Blockchain Explorer](./2-oct-21-2022-04-52-20-55-pm.webp)

And, when it’s ready get set for the all new user experience!

![Epirus Enterprise Blockchain Explorer](./4-2.webp)

If you were running the old version, make sure you remove the existing volumes.

`docker-compose down -v`

You can read more about the features of our free Chainlens Blockchain Explorer in the following [post](https://medium.com/web3labs/azure-blockchain-service-explorer-495e6702d762).  

This is a free version of our Chainlens Blockchain Explorer. For additional features such as full tokens support, and contract metadata upload (so all transaction and events are decoded), please use our offering available on the [Azure Marketplace](https://web3labs.com/azure-offer) .
