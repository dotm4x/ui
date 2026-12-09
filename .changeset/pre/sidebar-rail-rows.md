---
'@dotm4x/ui': patch
---

In a collapsed `Sidebar`, rows with a badge keep the width of the icon, so their hover highlight no longer runs past the rail. The sidebar's tooltips share one `TooltipGroup`, so moving between icons switches the tooltip without a delay.
