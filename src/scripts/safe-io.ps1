# Usage in a generator:  . "$PSScriptRoot\safe-io.ps1"
$script:Strict = New-Object Text.UTF8Encoding($false, $true)
$script:Utf8   = New-Object Text.UTF8Encoding($false)
$script:Cp     = [Text.Encoding]::GetEncoding(1252)
$c  = '[\u0080-\u00BF\u0152\u0153\u0160\u0161\u0178\u017D\u017E\u0192\u02C6\u02DC\u2013\u2014\u2018-\u201A\u201C-\u201E\u2020-\u2022\u2026\u2030\u2039\u203A\u20AC\u2122]'
$script:Moji = [regex]"[\u00C2-\u00DF]${c}|[\u00E0-\u00EF]${c}{2}|[\u00F0-\u00F4]${c}{3}"
$script:Ev = [Text.RegularExpressions.MatchEvaluator]{
  param($m)
  $b = foreach ($ch in $m.Value.ToCharArray()) { if ([int]$ch -le 255) { [byte][int]$ch } else { $script:Cp.GetBytes([string]$ch)[0] } }
  try { $script:Strict.GetString([byte[]]$b) } catch { $m.Value }
}

function Repair-Text([string]$Text) {
  $t = $Text
  for ($i = 0; $i -lt 2; $i++) { $t = $script:Moji.Replace($t, $script:Ev) }
  $t = $t -replace '[\u200B\u2060\uFEFF\u00AD]', ''
  $t = $t -replace '[\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000]', ' '
  $t = $t -replace '[ \t]*\u2014[ \t]*', ' [char]0x2014 '.Replace('[char]0x2014', [string][char]0x2014)
  $t -replace ' {2,}', ' '
}

function Read-Utf8([string]$Path) {
  $b = [IO.File]::ReadAllBytes($Path)
  try { $script:Strict.GetString($b) } catch { $script:Cp.GetString($b) }
}

function Write-Utf8([string]$Path, [string]$Text) {
  [IO.File]::WriteAllText($Path, (Repair-Text $Text), $script:Utf8)
}