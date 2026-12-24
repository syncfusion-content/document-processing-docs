@echo off
rem ---------------------------------------------------------------------------
rem Generates one TOC for each platform/product pair in TOC_TARGETS:
rem   net/pdf-library  ->  Document-Processing-toc-net-pdf-library.html
rem
rem toc-filter-template.html holds the order and the rules:
rem   #Insert toc-x.html#                 insert the file as it is
rem   #Insert toc-x.html as React#        insert it and use "React" as its label
rem   #Insert toc-{platform}-{product}.html#   insert the selected product file
rem   #If a, b#  ...  #EndIf#             keep the lines only for these products:
rem        library          any library product, and Data Extraction
rem        pdf-viewer       that product on every platform
rem        net/pdf-library  that product on that platform only
rem #InsertOnlyInAll ...# lines in the TOC files are left out (see toc-all.bat).
rem
rem The generated TOC is indented by nesting level. It is not written when a tag
rem is not closed correctly.
rem
rem Usage: toc-filter.bat [output folder]
rem Exit code: 0 = generated, 1 = failed (no output file is changed)
rem ---------------------------------------------------------------------------
setlocal
set "TOC_TARGETS="
set "TOC_TARGETS=%TOC_TARGETS% angular/pdf-viewer asp-net-core/pdf-viewer asp-net-mvc/pdf-viewer blazor-classic/pdf-viewer blazor/pdf-viewer flutter/pdf-viewer"
set "TOC_TARGETS=%TOC_TARGETS% javascript-es5/pdf-viewer javascript-es6/pdf-viewer net-maui/pdf-viewer react/pdf-viewer uwp/pdf-viewer vue/pdf-viewer"
set "TOC_TARGETS=%TOC_TARGETS% winforms/pdf-viewer wpf/pdf-viewer xamarin-android/pdf-viewer xamarin-ios/pdf-viewer xamarin/pdf-viewer"
set "TOC_TARGETS=%TOC_TARGETS% blazor/smart-pdf-viewer net-maui/smart-pdf-viewer"
set "TOC_TARGETS=%TOC_TARGETS% angular/docx-editor asp-net-core/docx-editor asp-net-mvc/docx-editor blazor/docx-editor javascript-es5/docx-editor javascript-es6/docx-editor"
set "TOC_TARGETS=%TOC_TARGETS% net-maui/docx-editor react/docx-editor uwp/docx-editor vue/docx-editor wpf/docx-editor"
set "TOC_TARGETS=%TOC_TARGETS% angular/spreadsheet asp-net-core/spreadsheet asp-net-mvc/spreadsheet blazor/spreadsheet javascript-es5/spreadsheet javascript-es6/spreadsheet"
set "TOC_TARGETS=%TOC_TARGETS% net-maui/spreadsheet react/spreadsheet uwp/spreadsheet vue/spreadsheet winforms/spreadsheet wpf/spreadsheet"
set "TOC_TARGETS=%TOC_TARGETS% angular/pptx-editor asp-net-core/pptx-editor asp-net-mvc/pptx-editor javascript-es5/pptx-editor javascript-es6/pptx-editor react/pptx-editor"
set "TOC_TARGETS=%TOC_TARGETS% vue/pptx-editor"
set "TOC_TARGETS=%TOC_TARGETS% flutter/pdf-library javascript/pdf-library net/pdf-library"
set "TOC_TARGETS=%TOC_TARGETS% java/word-library javascript/word-library net/word-library"
set "TOC_TARGETS=%TOC_TARGETS% flutter/excel-library javascript/excel-library net/excel-library"
set "TOC_TARGETS=%TOC_TARGETS% javascript/powerpoint-library net/powerpoint-library"
set "TOC_TARGETS=%TOC_TARGETS% net/markdown-library"
set "TOC_TARGETS=%TOC_TARGETS% net/document-chunking-library"
set "TOC_TARGETS=%TOC_TARGETS% net/data-extraction"

set "TOC_DIR=%~dp0"
set "TOC_BAT=%~f0"
set "TOC_OUT=%~f1"
if "%~1"=="" set "TOC_OUT=%~dp0.."
powershell -NoProfile -ExecutionPolicy Bypass -Command "$s = [IO.File]::ReadAllText($env:TOC_BAT); & ([scriptblock]::Create($s.Substring($s.LastIndexOf('#POWERSHELL#') + 12)))"
exit /b %ERRORLEVEL%

#POWERSHELL#
$ErrorActionPreference = 'Stop'
# Latin1 maps every byte to one character, so the content is copied unchanged.
$enc    = [Text.Encoding]::GetEncoding(28591)
$dir    = $env:TOC_DIR
$marker = [regex]'#Insert +(toc-[^\s#]+\.html)(?: +as +([^#\r\n]+?))? *#'
$label  = [regex]'\A(\s*<li>\s*(?:<a [^>]*>)?\s*)[^<\r\n]*?(?=\s*(?:<|\r?\n))'
$libraries = 'pdf-library', 'word-library', 'excel-library', 'powerpoint-library',
             'markdown-library', 'document-chunking-library', 'data-extraction'
$products  = $libraries + 'pdf-viewer', 'smart-pdf-viewer', 'docx-editor', 'pptx-editor', 'spreadsheet'

# Keeps the lines whose #If# rules match the selected platform and product.
function Select-Lines([string]$text, [string]$platform, [string]$product) {
    $sb = New-Object Text.StringBuilder
    $stack = New-Object Collections.Stack
    $keep = $true
    foreach ($line in [regex]::Split($text, '(?<=\n)')) {
        if ($line -match '^\s*#If +([^#]+)#\s*$') {
            $match = $false
            foreach ($rule in ($Matches[1] -split ',')) {
                $rule = $rule.Trim()
                if ($rule -ne 'library' -and $products -notcontains ($rule -replace '^[^/]+/', '')) {
                    throw "Unknown product '$rule' in an #If# line."
                }
                if (($rule -eq 'library' -and $libraries -contains $product) -or
                    $rule -eq $product -or $rule -eq "$platform/$product") { $match = $true }
            }
            $stack.Push($keep)
            $keep = $keep -and $match
        } elseif ($line -match '^\s*#EndIf#\s*$') {
            if ($stack.Count -eq 0) { throw '#EndIf# without #If#.' }
            $keep = $stack.Pop()
        } elseif ($keep) {
            [void]$sb.Append($line)
        }
    }
    if ($stack.Count -ne 0) { throw '#If# without #EndIf#.' }
    return $sb.ToString().Replace('{platform}', $platform).Replace('{product}', $product)
}

function Expand-Toc([string]$name, [string]$text, [string[]]$parents) {
    $text = $text -replace '(?m)^[ \t]*#InsertOnlyInAll [^#\r\n]*#[ \t]*\r?\n', ''
    $sb = New-Object Text.StringBuilder
    $pos = 0
    foreach ($m in $marker.Matches($text)) {
        $file = $m.Groups[1].Value
        $path = Join-Path $dir $file
        if ($parents -contains $file) { throw "$file is inserted inside itself (in $name)." }
        if (-not (Test-Path -LiteralPath $path)) { throw "$file is missing (needed by $name)." }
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
    $template = 'toc-filter-template.html'
    $source = [IO.File]::ReadAllText((Join-Path $dir $template), $enc)
    if (-not (Test-Path -LiteralPath $env:TOC_OUT -PathType Container)) { throw "Output folder not found: $env:TOC_OUT" }
    $results = [ordered]@{}
    foreach ($target in ($env:TOC_TARGETS -split '\s+' | Where-Object { $_ })) {
        $platform, $product = $target -split '/', 2
        if ($products -notcontains $product) { throw "Unknown product in TOC_TARGETS: $target" }
        $html = Expand-Toc $template (Select-Lines $source $platform $product) @($template)
        $left = [regex]::Match($html, '#(Insert|If|EndIf)\b[^\r\n]*')
        if ($left.Success) { throw "Marker not understood for ${target}: $($left.Value)" }
        $results["Document-Processing-toc-$platform-$product.html"] = Format-Toc "Document-Processing-toc-$platform-$product.html" $html
    }
    # Write only after every TOC was built without errors.
    foreach ($name in $results.Keys) {
        $path = [IO.Path]::GetFullPath((Join-Path $env:TOC_OUT $name))
        [IO.File]::WriteAllText($path, $results[$name], $enc)
        Write-Host "Generated $path"
    }
    # Report product files that were added but not listed in TOC_TARGETS.
    $pattern = '^toc-(.+?)-(' + (($products | Sort-Object Length -Descending) -join '|') + ')\.html$'
    Get-ChildItem -LiteralPath $dir -Filter 'toc-*.html' | ForEach-Object {
        if ($_.Name -match $pattern -and -not $results.Contains("Document-Processing-$($_.Name)")) {
            Write-Host "WARNING: $($_.Name) is not listed in TOC_TARGETS."
        }
    }
    exit 0
} catch {
    Write-Host "ERROR: $($_.Exception.Message)"
    exit 1
}
