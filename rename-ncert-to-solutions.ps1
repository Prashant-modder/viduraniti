<#
.SYNOPSIS
  Renames the /ncert section of the site to /solutions and tidies the stray "about" file inside it.

.DESCRIPTION
  1. Backs up src and public to a zip.
  2. Moves src\pages\ncert to src\pages\solutions (git mv when the project is a git repo).
  3. Handles src\pages\<new>\about\index.js: an empty file is deleted, a non-empty one is moved to src\_legacy\about.
     The About page stays at src\pages\about.astro, outside the section.
  4. Replaces the route /ncert with /solutions in src, public and the top-level config and notes files
     (only whole route words: /ncert, /ncert/..., 'ncert'; never ncert-something).
  The label "NCERT" shown on screen is NOT changed. Change it by hand where you want it.

.PARAMETER Root     The project folder (has package.json). Default: the current folder.
.PARAMETER From     Old route name. Default: ncert
.PARAMETER To       New route name. Default: solutions
.PARAMETER DryRun   Show what would change and change nothing.

.EXAMPLE
  powershell -ExecutionPolicy Bypass -File .\rename-ncert-to-solutions.ps1 -DryRun
  powershell -ExecutionPolicy Bypass -File .\rename-ncert-to-solutions.ps1
#>
[CmdletBinding()]
param(
  [string]$Root = (Get-Location).Path,
  [string]$From = 'ncert',
  [string]$To   = 'solutions',
  [switch]$DryRun
)

$ErrorActionPreference = 'Stop'
$Root = (Resolve-Path -LiteralPath $Root).Path

if (-not (Test-Path -LiteralPath (Join-Path $Root 'package.json'))) { throw "No package.json in $Root. Run this from the project folder, or pass -Root." }
$pages  = Join-Path $Root 'src\pages'
$oldDir = Join-Path $pages $From
$newDir = Join-Path $pages $To
if (-not (Test-Path -LiteralPath $oldDir)) { throw "Folder not found: $oldDir" }
if (Test-Path -LiteralPath $newDir)        { throw "Target already exists: $newDir. Nothing was changed." }

$isGit = Test-Path -LiteralPath (Join-Path $Root '.git')
if ($isGit) {
  $dirty = & git -C $Root status --porcelain
  if ($dirty) { Write-Warning 'You have uncommitted changes. A backup zip is made first, but committing first is safer.' }
}

# Which files get the text replacement
$exts = '.astro', '.ts', '.js', '.mjs', '.cjs', '.json', '.md', '.css', '.html', '.txt'
$skip = '\\(node_modules|dist|\.astro|\.git)\\'
$files = @()
foreach ($d in 'src', 'public') {
  $p = Join-Path $Root $d
  if (Test-Path -LiteralPath $p) {
    $files += Get-ChildItem -LiteralPath $p -Recurse -File | Where-Object { ($exts -contains $_.Extension.ToLower()) -and ($_.FullName -notmatch $skip) }
  }
}
$files += Get-ChildItem -LiteralPath $Root -File | Where-Object { $_.Name -match '^(astro\.config\..+|README\.md|.*features\.md)$' }

$esc      = [regex]::Escape($From)
$routeRe  = [regex]("(?<![A-Za-z0-9_\-])/" + $esc + "(?![A-Za-z0-9_\-])")
$quotedRe = [regex]("(?<=['""])" + $esc + "(?=['""])")

# Count what would change
$plan = @()
foreach ($f in $files) {
  $text = [System.IO.File]::ReadAllText($f.FullName)
  $n = $routeRe.Matches($text).Count + $quotedRe.Matches($text).Count
  if ($n -gt 0) { $plan += [pscustomobject]@{ File = $f.FullName.Substring($Root.Length + 1); Changes = $n; Path = $f.FullName } }
}

Write-Host ''
Write-Host "Move:    src\pages\$From  ->  src\pages\$To"
Write-Host "Replace: '/$From' with '/$To' in $($plan.Count) file(s), $((($plan | Measure-Object Changes -Sum).Sum)) place(s)"
$plan | Sort-Object File | ForEach-Object { Write-Host ("   {0,3}  {1}" -f $_.Changes, $_.File) }

if ($DryRun) {
  Write-Host ''
  Write-Host 'Dry run only. Nothing was changed.'
  return
}

# 1. Backup
$stamp = Get-Date -Format 'yyyyMMdd-HHmmss'
$zip = Join-Path $Root ("viduraniti-before-rename-$stamp.zip")
$toZip = @(); foreach ($d in 'src', 'public') { $p = Join-Path $Root $d; if (Test-Path -LiteralPath $p) { $toZip += $p } }
Compress-Archive -LiteralPath $toZip -DestinationPath $zip
Write-Host ''
Write-Host "Backup:  $zip"

# 2. Move the folder
$moved = $false
if ($isGit) {
  try {
    & git -C $Root mv "src/pages/$From" "src/pages/$To" 2>$null
    if ($LASTEXITCODE -eq 0) { $moved = $true }
  } catch { $moved = $false }
}
if (-not $moved) { Move-Item -LiteralPath $oldDir -Destination $newDir }
Write-Host "Moved:   src\pages\$To"

# 3. The stray about file inside the section
$strayDir  = Join-Path $newDir 'about'
$strayFile = Join-Path $strayDir 'index.js'
if (Test-Path -LiteralPath $strayFile) {
  if ((Get-Item -LiteralPath $strayFile).Length -eq 0) {
    Remove-Item -LiteralPath $strayDir -Recurse -Force
    Write-Host "About:   removed the empty src\pages\$To\about\index.js (the About page is src\pages\about.astro)"
  } else {
    $legacy = Join-Path $Root 'src\_legacy\about'
    New-Item -ItemType Directory -Force -Path $legacy | Out-Null
    Move-Item -LiteralPath $strayFile -Destination (Join-Path $legacy 'index.js')
    if (-not (Get-ChildItem -LiteralPath $strayDir -Force)) { Remove-Item -LiteralPath $strayDir -Force }
    Write-Host 'About:   moved the non-empty about\index.js to src\_legacy\about\index.js. Check it.'
  }
}

# 4. Replace the route text (paths changed after the move, so list the files again)
$utf8 = New-Object System.Text.UTF8Encoding($false)
$done = 0
foreach ($d in 'src', 'public') {
  $p = Join-Path $Root $d
  if (-not (Test-Path -LiteralPath $p)) { continue }
  Get-ChildItem -LiteralPath $p -Recurse -File | Where-Object { ($exts -contains $_.Extension.ToLower()) -and ($_.FullName -notmatch $skip) } | ForEach-Object {
    $text = [System.IO.File]::ReadAllText($_.FullName)
    $new  = $quotedRe.Replace($routeRe.Replace($text, "/$To"), $To)
    if ($new -ne $text) { [System.IO.File]::WriteAllText($_.FullName, $new, $utf8); $done++ }
  }
}
Get-ChildItem -LiteralPath $Root -File | Where-Object { $_.Name -match '^(astro\.config\..+|README\.md|.*features\.md)$' } | ForEach-Object {
  $text = [System.IO.File]::ReadAllText($_.FullName)
  $new  = $quotedRe.Replace($routeRe.Replace($text, "/$To"), $To)
  if ($new -ne $text) { [System.IO.File]::WriteAllText($_.FullName, $new, $utf8); $done++ }
}
Write-Host "Updated: $done file(s)"

Write-Host ''
Write-Host 'Done. Next:'
Write-Host "  1. Run the site (npm run dev) and open /$To."
Write-Host "  2. Old links to /$From will 404. To keep them working, add this to astro.config.mjs inside defineConfig({ ... }):"
Write-Host "       redirects: { '/$From': '/$To', '/$From/[...slug]': '/$To/[...slug]' },"
Write-Host "  3. The label NCERT on screen was left alone. Rename it where you want it."
Write-Host "  4. To undo: delete src and public, then unzip $zip into the project folder."
