#!/usr/bin/env python3
"""The custom domain is already the live production site.

An earlier version of this script rewrote canonical URLs from
https://erezoren.github.io/A-T-SOLUTIONS/ to https://attacticalsolutions.com/
and activated the CNAME file. That switch has already happened.

The old script did not know about every page, and it deleted CNAME.ready.
It must not be run again. This file now exits without changing anything.

Read README.md before changing the domain, sitemap, or Search Console setup.
"""

print("No files were changed.")
print("Production URL: https://attacticalsolutions.com/")
print("The custom domain is already live. See README.md.")
