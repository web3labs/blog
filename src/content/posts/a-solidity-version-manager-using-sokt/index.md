---
title: "A Solidity Version Manager using Sokt"
description: "In my last blog post, I discussed the issues presented by having to switch between different versions of the Solidity compiler on a daily basis. Sokt, is…"
date: 2020-03-17T00:00:00.000Z
author: joshua
cover: ./cover.webp
---

In my last [blog post](/making-manual-solidity-version-management-a-thing-of-the-past/), I discussed the issues presented by having to switch between different versions of the Solidity compiler on a daily basis. [Sokt](https://github.com/web3j/web3j-sokt), is the software written by Web3 Labs to tackle these problems and to streamline the experience for developers. The great news is that [Web3j](https://www.web3labs.com/web3j) now uses the [Sokt](https://github.com/web3j/web3j-sokt) library to compile Solidity code. This means that almost all possible Solidity versions can be targeted without user intervention!

## The Problem

But, whilst Sokt allows for efficient compilation of smart contracts programmatically, it didn't entirely solve the problem that we were facing when working with multiple projects all requiring different Solidity versions, often directly from the command line.

For that, we designed a CLI-based tool called [svm](https://github.com/web3j/svm) (Solidity Version Manager), which leverages the Sokt library to install and manage Solidity versions from the CLI.   

![A Solidity Version Manager using SoktBlog](./a-solidity-version-manager-using-soktblog.webp)

## The Solution

If you’ve used Jabba for managing Java versions or nvm for managing node.js versions before, this kind of tool will be familiar to you. It allows you to easily switch between different versions of Solidity from the command line and to download and install new versions, all without leaving your Terminal.  The easiest way to communicate how exactly this works is with a video:  

![Installing the Solidity Version Manager](./image1.gif)

The video above demonstrates the process of:

1. Installing svm
2. Using it to list available Solidity versions to install from a remote listing
3. Installing & using Solidity 0.5.9
4. installing & using 0.6.2

All this from the same shell!  The creation of aliases is also supported. For example, one might want to alias ‘latest’ to 0.6.3, or ‘default’ to 0.5.9, if 0.5.9 was the most frequently used version on a certain system. When installing Solidity with svm on Windows or Linux, the latest binaries are downloaded directly from the [Solidity releases page](https://github.com/ethereum/solidity/releases) on Github. However, the native images for macOS are not distributed on this page so Web3 Labs has produced and hosted statically linked builds for [macOS](https://github.com/web3j/solidity-darwin-binaries/releases).

Other supported commands using svm are as follows:

<table>
<tbody>
<tr>
<td> install &lt;version&gt; </td>
<td>Download and install Solidity</td>
</tr>
<tr>
<td>uninstall &lt;version&gt;</td>
<td>Uninstall Solidity</td>
</tr>
<tr>
<td>use &lt;version&gt;</td>
<td>Modify PATH to use specific Solidity version</td>
</tr>
<tr>
<td>current</td>
<td>Display currently 'use'ed version</td>
</tr>
<tr>
<td>ls </td>
<td>List installed versions</td>
</tr>
<tr>
<td>ls-remote</td>
<td>List remote versions available for install</td>
</tr>
<tr>
<td>alias &lt;name&gt; &lt;version&gt;</td>
<td>Resolve or update an alias</td>
</tr>
<tr>
<td>unalias &lt;name&gt;</td>
<td>Delete an alias</td>
</tr>
<tr>
<td>deactivate</td>
<td>Deactivates svm in the current shell</td>
</tr>
</tbody>
</table>

You might think that since Sokt targets the JVM, there will be a Java dependency. But by using GraalVM, svm is available as a native image for both Linux and macOS. However, a Java 8 dependency remains on Windows, as GraalVM has not matured on Windows enough to produce executables for complex projects on Windows.

## Installation

We hope that Sokt and svm will address a significant pain point for lots of Solidity developers; if you’d like to give svm a try, it can be installed like so on Linux and macOS:

`curl -L https://github.com/web3j/svm/raw/master/install.sh | bash && source ~/.svm/svm.sh`

And with Windows:

```powershell
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

Invoke-Expression (

  Invoke-WebRequest https://github.com/web3j/svm/raw/master/install.ps1 -UseBasicParsing

).Content
```

It’s really great for developers to be able to save time on repetitive and monotonous tasks like managing compiler versions.

If svm is useful to you, you might very well also benefit from using [Sokt](https://github.com/web3j/web3j-sokt) to integrate similar capabilities into your deployed software, as well as other [open source software](https://github.com/web3j/) from Web3 Labs.
