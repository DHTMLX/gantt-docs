---
title: "Export Module for PDF, PNG, Excel, and iCal"
sidebar_label: "PDF/PNG/Excel module"
---

# Export Module for PDF, PNG, Excel, and iCal

This export module can export data to PDF, PNG, Excel, and iCal files. It can be installed on any platform as a Node.js application or as a Docker image.

It doesn't include the import/export functionality for the MS Project and Primavera files. If you need such a functionality, you should use 
the [corresponding export module](guides/msp-export-module.md) or our online server.

:::note
This module forwards MS Project and Primavera P6 requests to the address in the `MSP_SERVICE_ENDPOINT` environment variable. Starting from version 0.9.0, the variable has no default value: set it to the online export service at `https://export.dhtmlx.com/msproject` or to your own MS Project export module. Versions 0.8.4 and older use the online export service when the variable is not set. See [How the two modules work together](guides/export-modules.md#service-topology).
:::


## Installation guide

First, you need to download and install Node.js. You can find the installation instructions [on their website](https://nodejs.org/en/).

You can download the export module in the Client's Area on the Downloads tab. Check the image below:

![PDF export module download](/img/pdf_export_module_download.png)

After downloading that file, unpack it somewhere, then open the command line and navigate to the folder with the export module. For example:

~~~
cd C:\export_module
~~~

Then you need to install the modules for the application:

~~~
npm install
~~~

In version 0.7.7 and older, you need to [install additional components to the computer without graphical interface](#using-server-without-graphical-interface).

To start the export module, use the following command:

~~~
npm start
~~~

To test how it works, you can open the following URL: **http://localhost:3200/test**.

Or open the main page and click the Test link: **http://localhost:3200**.

## Configuration

The module reads its settings from environment variables, for example:

~~~
PAGE_RENDER_TIMEOUT=600000 npm start
~~~

In Docker, set the variables in the `environment` section of `docker-compose.yml` or with the `-e` option of `docker run`. The README file of the module describes all settings.

Version 0.9.0 adds these settings or changes their defaults. Check them when you update the module:

| Variable | Default | Description |
|---|---|---|
| `MSP_SERVICE_ENDPOINT` | none | The address for MS Project and Primavera P6 requests. See [MS Project and Primavera P6 requests](guides/pdf-export-module-migration.md#msp-service-endpoint) |
| `PAGE_RENDER_TIMEOUT` | `300000` | The time limit of one render, in milliseconds. `0` turns it off. See [Render timeouts](guides/pdf-export-module-migration.md#render-timeouts) |
| `PROTOCOL_TIMEOUT` | `600000` | The time limit of one command to Chrome, in milliseconds. `0` turns it off |
| `EXPORT_MAX_QUEUE` | `100` | The number of requests that can wait for an export. `0` removes the limit. See [Queue limit](guides/pdf-export-module-migration.md#queue-limit) |
| `EXPORT_MAX_RENDER_DIMENSION`, `EXPORT_MAX_SLICE_COUNT`, `EXPORT_MAX_PDF_PAGES`, `EXPORT_MAX_TASKS`, `EXPORT_MAX_LINKS`, `EXPORT_MAX_COLUMNS` | See [Export size limits](guides/pdf-export-module-migration.md#export-limits) | Limits for PDF and PNG export. `0` removes a limit |

## Using server without graphical interface

This section applies to version 0.7.7 and older, which renders the chart with Electron. Version 0.8.0 and newer renders the chart with Puppeteer in headless Chrome and doesn't need Xvfb.

If you plan to use the export module on a headless server, you need to install additional components. Here is the command for the Deb-based distros:

~~~
apt-get install -y xvfb libgtk2.0-0 libgtk-3-0 libgbm-dev 
libnotify-dev libnss3 libxss1 libasound2 libxtst6 xauth
~~~

Here is the command for the RPM-based distros:

~~~
yum install -y xorg-x11-server-Xvfb gtk2-devel gtk3-devel 
libnotify-devel GConf2 nss libXScrnSaver alsa-lib
~~~

Then you need to run it with another command:

~~~
npm run start:docker
~~~

or

~~~
xvfb-run node index.js
~~~

## Problem solving

### Old Node.js version

The export module is compatible with Node.js v22.12 and newer. If you have an older version, update Node.js.

### MS Project export returns "MSP service endpoint is not configured"

Version 0.9.0 and newer doesn't send MS Project and Primavera P6 requests anywhere until you set the `MSP_SERVICE_ENDPOINT` environment variable. See [MS Project and Primavera P6 requests](guides/pdf-export-module-migration.md#msp-service-endpoint).

### Export fails with "Page render timeout" or "Timeout trigger"

The export took longer than `PAGE_RENDER_TIMEOUT`. Gantt export reports `Page render timeout`, Scheduler PDF and PNG export report `Timeout trigger`. In version 0.9.0 and newer, the default is 5 minutes when the variable is not set. For large charts, increase the value. A Gantt PDF export with `merge_pages` and a Gantt PNG export with `slice_archive` can return an incomplete file instead of the error. See [Render timeouts](guides/pdf-export-module-migration.md#render-timeouts).

### Export fails with "exceeds the server limit"

The PDF or PNG export has more tasks, links, grid columns, PDF pages, or PNG slices than the module allows. The error contains the name of the count, for example `Task count`. Find this name in the table of [Export size limits](guides/pdf-export-module-migration.md#export-limits) and increase the variable in the same row.

### Export requests return HTTP 503

The queue of waiting exports is full. Send the request again later, or increase `EXPORT_MAX_QUEUE`. See [Queue limit](guides/pdf-export-module-migration.md#queue-limit).

### Export to PDF never ends

If you use Windows with the custom DPI settings or fonts, there is a bug in the Electron component of version 0.6.7 and older. To make it work, you need to install an earlier version:

~~~
npm install electron@6.1
~~~

### Export to PDF/PNG doesn't work on Mac M1

This problem occurs in version 0.6.7 and older. To solve it, update the export module.

The Electron version that these versions use doesn't have builds for the Darwin-ARM64 architecture. If you can't update the module, you can try installing Electron 11 as a workaround:

~~~
npm install electron@11
~~~

The basic export functionality should work, but we didn't check whether all features work correctly with that version.

### Export to PDF doesn't work

There can be different reasons for that. You need to check the error messages.

If you get one of the following errors:

* Failed to get crash dump id

* Electron crashed!

* Chrome launch failed

most likely, it means that the browser that renders the chart can't start on your server:

- Version 0.8.0 and newer renders the chart with Puppeteer and writes `Chrome launch failed` to its console output. Check that the server has the system libraries that Chrome needs, see [Chrome doesn't launch on Linux](https://pptr.dev/troubleshooting#chrome-doesnt-launch-on-linux) in the Puppeteer documentation.
- Version 0.7.7 and older renders the chart with Electron. If the export module is working on a headless server, you will need to [install the necessary components to use PDF and PNG export](#using-server-without-graphical-interface).

Or you can build a Docker image: it includes all the components that the export module needs.

### Using a Docker image

Build the Docker image with the following command:

~~~
docker build -t dhtmlx/scheduler-gantt-export ./
~~~

Run the Docker image using the command below:

~~~
docker run -d -p 3200:3200 dhtmlx/scheduler-gantt-export
~~~

3200 is the port on which the docker service will work.
