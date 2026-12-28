---
title: "What's New in the PDF Export Module"
sidebar_label: "PDF/PNG/Excel module"
---

What's New in the PDF Export Module
===================================

## 0.9.0

Version 0.9.0 changes several defaults. Before you update, read [Migrating the PDF/PNG/Excel Module](guides/pdf-export-module-migration.md#08---09).

- **Breaking change**: MS Project and Primavera P6 import and export are no longer sent to the online export service by default. To keep using it, set `MSP_SERVICE_ENDPOINT=https://export.dhtmlx.com/msproject`, or set the address of your own MS Project export module
- Render timeouts no longer depend on the request. When they are not set, `PAGE_RENDER_TIMEOUT` is 5 minutes and `PROTOCOL_TIMEOUT` is 10 minutes on every install. Set `0` to turn a timeout off
- Added limits for PDF and PNG export (`EXPORT_MAX_*` variables). An export with too many tasks, links, grid columns, PDF pages or PNG slices fails with an error. A requested width or height, and a single PNG image, larger than the size limit (10000 px by default) are cut to it
- `EXPORT_MAX_QUEUE` now defaults to `100` when it is not set. When the queue is full, new export requests get HTTP `503`
- Scripts and inline event handlers in exported content no longer run
- Improved HTML sanitizing in Gantt PDF and PNG export. Grid cells allow more formatting markup
- Improved validation of the Scheduler `mode` and `zoom` parameters and of stored export download paths. Links to earlier stored exports keep working
- Gantt Excel export and import show the same timeout message as Gantt PDF and PNG export
- Fixed Excel export and import using the timeout of an earlier request
- Fixed numbers returned by column templates being empty in Excel export. They are written as text
- Fixed right-to-left (RTL) layout not being applied in Scheduler PDF and PNG export
- Fixed iCal export of event fields with special characters, and the `TZID=undefined` value
- Updated dependency packages
- Included since 0.8.2, but not announced before: blocking of external resources on private, loopback, link-local and cloud metadata addresses; Chrome sandbox with an automatic fallback; longer stored export ids; the `docker-compose` data volume at `FILES_ROOT`; a fix for a memory leak under load

## 0.8.4

- Fixed Scheduler PDF export with a watermark making the page about twice as tall as the Scheduler, with a blank area below it
- Fixed Scheduler PDF and PNG export making the page at least 720px tall when the Scheduler was shorter, which left blank space below it
- Fixed Scheduler 7.x PDF and PNG export ignoring the width of the requested `format` and `orientation` in all views except Month
- Fixed the `zoom` parameter of Scheduler PDF and PNG export not changing the page width
- Updated the Scheduler test pages, including `/test`, to Scheduler 7.2

## 0.8.3

- Updated the base Docker image to Debian 13 (trixie)
- Updated dependency packages for building the Docker image

## 0.8.2

- Updated the Docker image to Debian 12 (bookworm)
- Removed the unused libgconf-2-4 package from the Docker image
- Set a fixed user id for `pptruser` in the Docker image, so mounted volumes stay writable after a rebuild

## 0.8.1

- Fixed broken PDF and PNG export for Gantt v6.0 and older introduced in 0.8.0
- Fixed orphaned Chrome processes accumulating under load, which could eventually make the export service unresponsive

## 0.8.0

- Migrated PDF/PNG rendering engine to Puppeteer
- Header and footer that are displayed for each page in multipage PDF export are now displayed over the page content
- Set correct DPI scale for Scheduler in PDF and PNG export
- Reduced Docker image size
- Security: this version removes a command injection vulnerability that affects earlier versions of the self-hosted module on Windows

## 0.7.7

- Fixed `width` and `height` parameters not being ignored in multipage PDF export when the `format` parameter is specified
- Fixed blank page add in the single page export when `merge_pages` is enabled
- Fixed temporary files deletion after export is finished
- Fixed HTML misalignment in complex layouts
- Improved the the page size calculation for Gantt PDF export
- Added automated tests to compare PDF and PNG export for Gantt and Scheduler

## 0.7.6

- Improved sanitizing HTML content for PDF and PNG export for Gantt and Scheduler
- Fixed Remote Code Execution and File Read vulnerabilities

## 0.7.5

- Fixed ReDos vulnerability for the Excel import

## 0.7.4

- Fixed background color in the multipage PDF headers and footers
- Fixed PDF and PNG export on old Scheduler versions (4.2-5.1)
- Fixed Scheduler PDF export with watermark

## 0.7.3

- Updated templates for Gantt 9.1

## 0.7.2

- Removed external Google fonts dependency for Gantt 9.0
- Improved PNG export when using the `slice_archive` config
- Improved support for special characters in the filename on Windows
- Improved PDF/PNG export timeout message
- Fixed PDF export with the landscape mode with the `merge_pages` config
- Fixed errors when using HTML in the header and footer parameters in the multipage export
- Fixed PDF and PNG export on Windows when the export module path has spaces
- Fixed the header and footer content zooming in the multipage export
- Fixed the `slice_checker` option when using a custom name in the PNG export
- Fixed PNG export hanging in some scenarios
- Fixed PDF/PNG export cancelling when receiving multiple export requests within the same millisecond on Windows

## 0.7.1

- Excel export: Added support for split tasks in the rendered timeline representation (`visual: true`)
- Excel export: Fixed task rendering when `end_date` is earlier than `start_date` in the rendered timeline representation
- Excel export: Don't show dates of unscheduled tasks

## 0.7.0
  
- Updated Electron version to 29
- Added custom margin support for PDF export
- Added support for footer and header on each page (including a way to specify the page number)
- Added support for A0, A1, A2, and Ledger formats
- Updated templates for Gantt and Scheduler
- The `background-clip: text` and other style rules should work since it is supported by Chrome 122
- Fixed PDF export with complex custom layout
- Fixed partial content export when using the resource panel
- Fixed empty pages in PDF when adding h1, h2 and similar tags in the `header`
- Fixed export hang when using custom data with the `raw: true` and `merge_pages: true` configs
- Fixed the Electron launch on Windows (EINVAL error)

## 0.6.7

- Updated templates for DHTMLX Gantt 9.0 raw export
- Fixes for the sticky scale cells for the `raw` export

## 0.6.6

- Ignore unscheduled tasks when using export to Excel with the 'visual' config
- Added templates for DHTMLX Gantt 9.0

## 0.6.5

- Fixes for DHTMLX Scheduler 7.0 template

## 0.6.4

- Added the multipage export in one PDF file (export the chart for the specified format by chunks, then merge the pages into one file)
- Added the feature to show the grid and timeline headers per page when using the multipage export in one file functionality

## 0.6.3

- Updated the base image for the node.js environment to Node.js 20 for the Docker images
- Optimized the Dockerfile and reduced the Docker image size

## 0.6.2

- Added template for DHTMLX Scheduler 7.0

## 0.6.0

- Changed the endpoint of MS Project / Primavera P6 export service
- Fixed for the Excel export: correct highlight of the timeline cells with the "visual:true" parameter
- Updated packages for building the docker file

## 0.5.9

- Updated the node.js version for the docker image
- Removed unused file in the docker image to fix the security warning
- Fixed the bug when the export doesn't work if we have the formatter in the grid columns

## 0.5.8

- Main page for the export module with the link to test the export module functionality (check the URL in the dropdown before testing it).
Example: [https://export.dhtmlx.com](https://export.dhtmlx.com)
- New feature: [import and export of Gantt for Node.js](guides/export-nodejs.md)
- Bug fix for the Excel export with the `visual:true` parameter. Now you can export data with several scales, 
different duration units, and tasks don't need to start and end at the beginning of the timeline cells

## 0.5.7

- Improved compatibility with Node.js 14
- Fixes for custom locales
- Added the "init" process for the docker.

## 0.5.6

- Fixed some memory leaks when running on headless servers (without the graphical interface) and in the docker

## 0.5.5

- Improved the work of the application inside the docker image

## 0.5.0

- Switched from PhantomJS to Electron for the PDF and PNG export
