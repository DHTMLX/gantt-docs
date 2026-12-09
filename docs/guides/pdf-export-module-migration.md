---
title: "Migrating the PDF/PNG/Excel Module"
sidebar_label: "PDF/PNG/Excel module migration"
---

# Migrating the PDF/PNG/Excel Module

This page lists the changes in the [export module for PDF, PNG, Excel, and iCal](guides/pdf-export-module.md) that can need an action when you update it. For the full list of changes, see [What's New in the PDF Export Module](guides/pdf-export-module-whatsnew.md).

The module reads its settings from environment variables. The README file of the module describes all of them.

## 0.8 -> 0.9

Version 0.9.0 changes several defaults. Check each section below before you update a module that runs on your server.

### MS Project and Primavera P6 requests {#msp-service-endpoint}

The PDF/PNG/Excel module doesn't convert MS Project and Primavera P6 files. It forwards these requests to the address in the `MSP_SERVICE_ENDPOINT` environment variable. See [How the two modules work together](guides/export-modules.md#service-topology).

Starting from 0.9.0, the variable has no default value. If it is not set, the module sends nothing and returns the following error:

~~~
MSP service endpoint is not configured
~~~

Set the variable to one of these addresses:

- the online export service, to keep the behavior of the earlier versions:

  ~~~
  MSP_SERVICE_ENDPOINT=https://export.dhtmlx.com/msproject
  ~~~

  The module then sends the Gantt data and the uploaded MS Project and Primavera P6 files to the online export service.

- the root address of your own [MS Project/P6 module](guides/msp-export-module.md), to keep the data in your network:

  ~~~
  MSP_SERVICE_ENDPOINT=http://localhost:5128
  ~~~

The `docker-compose.yml` file of the module contains this variable as a commented-out line.

The change doesn't affect the requests that you send to the MS Project/P6 module directly, with its address in the `server` parameter of `exportToMSProject()`, `importFromMSProject()`, `exportToPrimaveraP6()`, and `importFromPrimaveraP6()`.

### Render timeouts {#render-timeouts}

Starting from 0.9.0, the module takes the render timeouts from its settings. When a variable is not set, its default applies:

| Variable | Default | What it limits |
|---|---|---|
| `PAGE_RENDER_TIMEOUT` | `300000` (5 minutes) | One PDF or PNG render, one Gantt Excel export or import |
| `PROTOCOL_TIMEOUT` | `600000` (10 minutes) | One command that the module sends to Chrome |

- The values are in milliseconds.
- Set `0` to turn a timeout off.
- An empty value, for example `PAGE_RENDER_TIMEOUT=`, uses the default.
- Keep `PROTOCOL_TIMEOUT` equal to or greater than `PAGE_RENDER_TIMEOUT`.
- If your `docker-compose.yml` or start command sets a variable, that value applies instead of the default.

When a render takes longer than `PAGE_RENDER_TIMEOUT`, the export stops. Gantt export reports the `Page render timeout` error, Scheduler PDF and PNG export report the `Timeout trigger` error. If your exports of large charts fail with these errors, increase the timeout.

A Gantt PDF export with `merge_pages` and a Gantt PNG export with `slice_archive` don't always report an error: they can return only the pages or images that were ready before the timeout. If such a file has fewer pages or images than expected, increase the timeout.

The module runs one export at a time by default (`EXPORT_CONCURRENCY=1`), and the other exports wait for it. On a module that many users share, a shorter timeout, for example `PAGE_RENDER_TIMEOUT=20000`, prevents one slow export from blocking the others.

### Export size limits {#export-limits}

Version 0.9.0 adds limits for PDF and PNG export. They don't apply to Excel and iCal export. Set a limit to `0` to remove it.

| Variable | Default | What it limits | Name in the error |
|---|---|---|---|
| `EXPORT_MAX_TASKS` | `100000` | The number of tasks in a Gantt PDF or PNG export | `Task count` |
| `EXPORT_MAX_LINKS` | `200000` | The number of links in a Gantt PDF or PNG export | `Link count` |
| `EXPORT_MAX_COLUMNS` | `500` | The number of grid columns in a Gantt PDF or PNG export | `Column count` |
| `EXPORT_MAX_PDF_PAGES` | `2000` | The number of pages that a Gantt PDF export with `merge_pages` generates | `PDF page count` |
| `EXPORT_MAX_SLICE_COUNT` | `10000` | The number of images in a Gantt PNG export with `slice_archive` | `PNG slice count` |
| `EXPORT_MAX_RENDER_DIMENSION` | `10000` | The requested width and height of a PDF or PNG export, and the size of a single PNG image, in pixels | - |

The module checks the number of tasks, links, and columns only in the data of the chart. The export with `raw: true` sends markup instead of data, so these three limits don't apply to it.

When an export goes over one of the count limits, it fails with an error that contains the name of the count, for example:

~~~
Task count (120000) exceeds the server limit of 100000. Reduce the export or raise the corresponding limit.
~~~

Some of these errors start with `Internal server error.`, and the name of the count follows. Increase the variable in the same row of the table.

`EXPORT_MAX_RENDER_DIMENSION` doesn't cause an error:

- A larger `width` or `height` in the export request is reduced to the limit.
- A single PNG image that is larger than the limit is cut to it.
- A single-page PDF export without `width`, `height`, and `format` takes the size of the chart.

Chrome can leave empty areas in PNG images that are wider than about 10000 pixels, so increase this limit for PNG export with care.

### Queue limit {#queue-limit}

The `EXPORT_MAX_QUEUE` variable sets how many export requests can wait while other exports run. Starting from 0.9.0, its default is `100`. The `docker-compose.yml` file of the module sets the same value.

When the queue is full, the module rejects new requests with the HTTP `503` status and a `Retry-After` header. Each waiting request uses memory. If your users export at the same time often and the server has enough memory, increase the value. Set `0` to remove the limit.

### Scripts in exported content {#scripts-in-exported-content}

Starting from 0.9.0, the page that the module renders has a Content Security Policy. Only the scripts of the module run on this page. The browser blocks:

- `<script>` elements in the exported content, for example in the `header` or `footer`;
- inline event handlers, for example `onclick` or `onerror`;
- `<object>` and `<embed>` elements.

Styles, fonts, and images still load. If you used a script to change the exported chart, change the chart in your application before you call the export method. Then export its markup as it is with `raw: true`, and send the styles in the `header`. See [Exporting custom markup and styles](guides/export.md#exportingcustommarkupandstyles) and [Custom style for the output file](guides/export.md#customstylefortheoutputfile).

### HTML in task fields, column headers, and scale labels {#html-sanitizing}

This section applies to Gantt PDF and PNG export. If your export uses markup in task fields, grid column headers, or scale labels, check that the markup stays in the exported file.

The module applies these rules:

- the task text, the task fields that start with `$`, the labels of grid columns, and the labels and formats of the timeline scales keep the formatting markup that the task text allows;
- the other string fields of tasks, including the values that the grid columns show, allow more markup. Grid cells can also use the `u`, `s`, `sub`, `sup`, `small`, `mark`, `del`, `ins`, `abbr`, `label`, and `input` elements (for example, checkboxes), the `title`, `data-*`, and `aria-*` attributes, and images with `data:` URLs;
- the `id` and `parent` fields don't change;
- the `resource_id`, `calendar_id`, `owner_id`, and `constraint_type` fields keep their values when they contain no markup characters, so values such as `R&D` still match your lists.

These rules don't apply to the export with `raw: true`.

If a grid column loses markup in the exported file, use the elements and attributes listed above, or apply the formatting with CSS classes.

### Updating from 0.8.1 or older {#from-081}

Version 0.8.2 added these changes. Check them if you update from 0.8.1 or an older version:

- **External resources.** The module doesn't load stylesheets, fonts, and images from private, loopback, link-local, and cloud metadata addresses. Resources from the public internet load as before. To load resources from a server in your network, add its host to `EXPORT_ALLOWED_RESOURCE_HOSTS` (then only the listed hosts load), or set `EXPORT_BLOCK_PRIVATE_NETWORK=false`.
- **Chrome sandbox.** The module starts Chrome with its sandbox. If the server doesn't allow the sandbox, the module starts Chrome without it and writes a warning. The `CHROME_SANDBOX_MODE` variable (`auto`, `on`, or `off`) controls this.
- **Docker volume.** In `docker-compose.yml`, the data volume is mounted at `FILES_ROOT` (`/home/pptruser/data`), so stored exports stay after a restart of the container. If you use your own compose file, mount the volume at the same path.
