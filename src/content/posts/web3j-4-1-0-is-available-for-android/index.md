---
title: "Web3j 4.1.0 is available for Android"
description: "Here at blk.io we have been working hard to ensure that Android developers working with Ethereum have the latest and greatest of web3j’s features at their…"
date: 2018-12-11T00:00:00.000Z
author: sam
cover: ./cover.png
---

Here at blk.io we have been working hard to ensure that Android developers working with Ethereum have the latest and greatest of [web3j](https://github.com/web3j)’s features at their disposal, and this has its challenges. Whether it’s developing new features or fixing bugs one needs to be cognizant of writing code that will work on all supported platforms.

The last published android-specific build of web3j was web3j-3.3.1-android, and since then we’ve had numerous builds containing some great features and critical fixes that our community was itching to use on Android.  

Most of the recent web3j contributions heavily used Java 8’s features and constructs, such as Streams and CompletableFutures, but we still wanted to support devices running Android 4.0.3 (Ice Cream Sandwich, api level 15) so using Java 8 was not going to be easy.

![web3j](./web3j-blog.webp)

Enter [Gitcoin](https://gitcoin.co/), who generously supported us with a [bounty](https://github.com/web3j/web3j/issues/769) to make the necessary changes to bring the latest version of web3j to android 4.0.3.

Thanks to [Sergey](https://github.com/serso) for the hard work in delivering this excellent [piece of work](https://github.com/web3j/web3j/pull/809). As a result we have made a snapshot available for those wishing to preview the latest web3j on android.

## What do I need to do?

Update your dependency of web3j to *4.1.0-android-SNAPSHOT* and voila.

Note that web3j-android has come along way since the last release, so you will have to make some changes to your code as the API has changed. Take a look at our prior post for context.

### What’s next?

We will be looking to publish a release of 4.1.x with some other fixes and features soon, but in the meantime, we’d love to hear from you regarding your web3j Android adventures, [get in touch](mailto:hi@web3labs.com)!
