---
title: Installation and Requirements for JavaScript Excel Library | Syncfusion
description: Learn the system requirements, npm package, dependencies, and CDN options for installing the Syncfusion JavaScript Excel Library.
platform: document-processing
control: Excel
documentation: ug
---

# Installation and Requirements for JavaScript Excel Library

This page lists what you need to install and use the JavaScript Excel Library in a browser or in Node.js.

## Requirements

* Node.js 18 or later.
* npm 9 or later, or Yarn 1.22 or later.
* A supported browser, such as the latest versions of Microsoft Edge, Google Chrome, or Mozilla Firefox. The [JavaScript getting started guide](create-excel-document-javascript) also lists Safari.
* For TypeScript projects, TypeScript 5.0 or later.

The framework guides list additional requirements, such as Angular 20 or later and React 18 or later. For more information, see [Getting Started](getting-started).

## Install the Package

The library is published as the `@syncfusion/ej2-xlsx` package on `npmjs.com`. Install it with npm or Yarn:

```bash
npm install @syncfusion/ej2-xlsx --save
```

```bash
yarn add @syncfusion/ej2-xlsx
```

Then import the classes that you use:

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';
{% endhighlight %}
{% endtabs %}

The package provides a UMD build for CommonJS and global use, and an ES module build. The Node.js guide shows `require` syntax for CommonJS projects and `import` syntax for ES module projects.

## Package Dependencies

The following packages are dependencies of `@syncfusion/ej2-xlsx`. They are installed automatically, so you do not need to install them separately.

* `@syncfusion/ej2-base`
* `@syncfusion/ej2-calculate`
* `@syncfusion/ej2-compression`
* `@syncfusion/ej2-office-common`

## Use the CDN

To use the library in a plain HTML page without a bundler, load the Essential JS 2 global script from the Syncfusion CDN. For the script format and a complete example, see [Getting Started in JavaScript](create-excel-document-javascript).

## Licensing

A valid Syncfusion license is required to use the library in commercial applications. For the license types and how to generate a license key, see the [Licensing overview](https://help.syncfusion.com/document-processing/licensing/overview).

## See Also

* [Overview](overview)
* [Getting Started](getting-started)
