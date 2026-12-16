---
title: "Using Packages After Your Subscription Expires"
sidebar_label: "After Subscription Expires"
description: "What happens to your access to the paid DHTMLX @dhx Gantt npm packages when your subscription ends, and how to back them up."
---

# Using Packages After Your Subscription Expires

The paid Gantt packages - the commercial JavaScript library (`@dhx/gantt`) and the framework wrappers (`@dhx/react-gantt`, `@dhx/angular-gantt`, `@dhx/vue-gantt`) - are hosted on the private registry at `https://npm.dhtmlx.com`. Your account on that registry stays active after your subscription expires: you can still log in and install the package versions you had access to while your subscription was active. To get newer versions, renew your subscription.

The versions you are entitled to under your license remain yours to use. A local backup is optional. It lets you install these versions without access to `npm.dhtmlx.com` - for example, in an offline build environment or from your own registry.

:::note
This applies only to the paid `@dhx` packages. The public `dhtmlx-gantt` (Community) and `@dhtmlx/trial-*` (evaluation) packages live on the public npm registry and are not affected.
:::

## Back up your packages

### 1. Install the packages into a temporary project

~~~bash
mkdir dhtmlx-backup
cd dhtmlx-backup
npm init -y
npm install <your-dhtmlx-packages>   # e.g. npm install @dhx/gantt @dhx/react-gantt
~~~

### 2. Pack each library

The installed libraries are in `node_modules/@dhx`. For each package you want to keep, run `npm pack`:

~~~bash
cd node_modules/@dhx/<package-name>
npm pack
~~~

This generates a `.tgz` file in the current directory (for example `dhx-gantt-9.0.10.tgz`). Copy the generated `.tgz` files to a safe location - for example a `./lib/` folder in your project.

## Use the backed-up packages

Reference the local `.tgz` files in your project's `package.json` instead of the registry:

~~~json
"dependencies": {
  "@dhx/gantt": "file:./lib/dhx-gantt-9.0.10.tgz"
}
~~~

Then run `npm install` as usual. npm resolves the dependency from the local file, so no registry access is required.

For a PRO wrapper that depends on `@dhx/gantt`, back up both packages at the same version. List both tarballs so npm can resolve the core locally. For example, replace the filenames below with your React wrapper and core archives.

~~~json
"dependencies": {
  "@dhx/react-gantt": "file:./lib/wrapper.tgz",
  "@dhx/gantt": "file:./lib/core.tgz"
}
~~~

With pnpm, also add this override to `pnpm-workspace.yaml` at the workspace root. Use the same core archive.

~~~yaml
overrides:
  "@dhx/gantt": "file:./lib/core.tgz"
~~~

## Publishing to your own private registry

If you maintain your own npm registry, you can republish the backed-up packages there instead of referencing local files. Extract the package into a new folder (or copy it from `node_modules/@dhx/<package-name>`), open its `package.json`, and point `publishConfig` at your registry:

~~~json
"publishConfig": {
  "registry": "https://your.registry.example.com"
}
~~~

Then publish it:

~~~bash
npm publish
~~~

## If you cannot access your packages

If you cannot log in to `npm.dhtmlx.com` or install the versions you are entitled to, email us at [info@dhtmlx.com](mailto:info@dhtmlx.com) and we'll send you the latest versions you're entitled to.
