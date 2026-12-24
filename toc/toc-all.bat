@echo off
rem ---------------------------------------------------------------------------
rem Generates Document-Processing-toc-all.html (Platform = All, Product = All)
rem from the individual TOC files in this folder.
rem
rem toc-all-template.html holds the headings, the overview links and the order.
rem These markers are replaced with the content of the named TOC file:
rem   #Insert toc-x.html#                 insert the file as it is
rem   #Insert toc-x.html as React#        insert it and use "React" as its label
rem   #InsertOnlyInAll toc-x.html#        same, but only for this "All" TOC
rem A file can be inserted in more than one section.
rem
rem The generated TOC is indented by nesting level. It is not written when a tag
rem is not closed correctly.
rem
rem Usage: toc-all.bat [output file]
rem Exit code: 0 = generated, 1 = failed (the output file is not changed)
rem ---------------------------------------------------------------------------
setlocal
set "TOC_DIR=%~dp0"
set "TOC_BAT=%~f0"
set "TOC_OUT=%~f1"
if "%~1"=="" set "TOC_OUT=%~dp0..\Document-Processing-toc-all.html"
powershell -NoProfile -ExecutionPolicy Bypass -Command "$s = [IO.File]::ReadAllText($env:TOC_BAT); & ([scriptblock]::Create($s.Substring($s.LastIndexOf('#POWERSHELL#') + 12)))"
exit /b %ERRORLEVEL%

#POWERSHELL#
$ErrorActionPreference = 'Stop'
# Latin1 maps every byte to one character, so the content is copied unchanged.
$enc    = [Text.Encoding]::GetEncoding(28591)
$dir    = $env:TOC_DIR
$used   = @{}
$marker = [regex]'#Insert(?:OnlyInAll)? +(toc-[^\s#]+\.html)(?: +as +([^#\r\n]+?))? *#'
$label  = [regex]'\A(\s*<li>\s*(?:<a [^>]*>)?\s*)[^<\r\n]*?(?=\s*(?:<|\r?\n))'

function Expand-Toc([string]$name, [string]$text, [string[]]$parents) {
    $sb = New-Object Text.StringBuilder
    $pos = 0
    foreach ($m in $marker.Matches($text)) {
        $file = $m.Groups[1].Value
        $path = Join-Path $dir $file
        if ($parents -contains $file) { throw "$file is inserted inside itself (in $name)." }
        if (-not (Test-Path -LiteralPath $path)) { throw "$file is missing (needed by $name)." }
        $used[$file] = $true
        # The line break after the marker is kept, so drop the one at the end of the file.
        $part = [IO.File]::ReadAllText($path, $enc) -replace '(\r?\n)+\z', ''
        if ($m.Groups[2].Success) {
            $lm = $label.Match($part)
            if (-not $lm.Success) { throw "No label found at the start of $file." }
            $part = $lm.Groups[1].Value + $m.Groups[2].Value + $part.Substring($lm.Length)
        }
        $part = Expand-Toc $file $part ($parents + $file)
        [void]$sb.Append($text, $pos, $m.Index - $pos).Append($part)
        $pos = $m.Index + $m.Length
    }
    [void]$sb.Append($text, $pos, $text.Length - $pos)
    return $sb.ToString()
}

# Indents the TOC by nesting level and checks that every tag is closed correctly.
# Only the spacing between elements changes. Keep this function the same in
# toc-all.bat and toc-filter.bat.
function Format-Toc([string]$name, [string]$text) {
    $space  = [char[]]" `t`r`n"
    $tokens = [regex]::Matches($text, '<!--[\s\S]*?-->|<\?[\s\S]*?\?>|<a\b[^>]*>(?:(?!</?(?:a|li|ul)\b)[\s\S])*</a>|<[^>]*>|[^<]+|<')
    $out   = New-Object Text.StringBuilder
    $stack = New-Object Collections.Stack
    $last  = 'the start of the file'
    $afterLi = $false
    foreach ($t in $tokens) {
        $v = $t.Value.Trim($space)
        if ($v -eq '') { continue }
        $where = "in $name, after: $last"
        $parent = if ($stack.Count) { $stack.Peek() } else { '' }
        $isLi = $false
        if ($v -match '^<(ul|li)(?=[\s>])[^>]*>$') {
            $tag = $Matches[1]
            if ($tag -eq 'li' -and $parent -ne 'ul') { throw "<li> is not inside a <ul> $where" }
            if ($tag -eq 'ul' -and $parent -ne 'li' -and $stack.Count) { throw "<ul> is not inside an <li> $where" }
            [void]$out.Append("`r`n").Append("`t" * $stack.Count).Append($v)
            $stack.Push($tag)
            $isLi = $tag -eq 'li'
        } elseif ($v -match '^</(ul|li)\s*>$') {
            if ($parent -ne $Matches[1]) { throw "Unexpected $v $where" }
            [void]$stack.Pop()
            [void]$out.Append("`r`n").Append("`t" * $stack.Count).Append($v)
        } elseif ($v -match '^<(a\b[\s\S]*</a>$|!--|\?)') {
            if ($v -match '^<a\b') {
                if ($parent -ne 'li') { throw "Link is not inside an <li> ${where}: $v" }
                $last = $v
            }
            [void]$out.Append("`r`n").Append("`t" * $stack.Count).Append($v)
        } elseif ($v.StartsWith('<')) {
            throw "Tag is not closed or not supported: $v $where"
        } else {
            foreach ($line in $v.Split("`n")) {
                $line = $line.Trim($space)
                if ($line -eq '') { continue }
                # A heading without a link stays on the line of its <li>.
                if (-not ($afterLi -and -not $line.StartsWith('#'))) { [void]$out.Append("`r`n").Append("`t" * $stack.Count) }
                [void]$out.Append($line)
                $afterLi = $false
                $last = $line
            }
        }
        $afterLi = $isLi
    }
    if ($stack.Count) { throw "<$($stack.Peek())> is not closed at the end of $name." }
    return $out.ToString().Trim($space) + "`r`n"
}

try {
    $template = 'toc-all-template.html'
    $html = Expand-Toc $template ([IO.File]::ReadAllText((Join-Path $dir $template), $enc)) @($template)
    $left = [regex]::Match($html, '#Insert[^\r\n]*')
    if ($left.Success) { throw "Marker not understood: $($left.Value)" }
    [IO.File]::WriteAllText($env:TOC_OUT, (Format-Toc 'Document-Processing-toc-all.html' $html), $enc)
    Get-ChildItem -LiteralPath $dir -Filter 'toc-*.html' |
        Where-Object { $_.Name -notlike '*-template.html' -and -not $used.ContainsKey($_.Name) } |
        ForEach-Object { Write-Host "WARNING: $($_.Name) is not used in $template." }
    Write-Host "Generated $([IO.Path]::GetFullPath($env:TOC_OUT)) from $($used.Count) files."
    exit 0
} catch {
    Write-Host "ERROR: $($_.Exception.Message)"
    exit 1
}
